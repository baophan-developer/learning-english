import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { FiCheckCircle, FiRotateCcw } from "react-icons/fi";
import { isAnswered, formatPoints } from "@/features/exercises";
import type { Template } from "@/features/templates";
import {
    Alert,
    Button,
    ButtonLink,
    Modal,
    PageHeader,
    Spinner,
} from "@/shared/components/ui";
import { ExercisePanel } from "./components/ExercisePanel";
import { KnowledgePanel } from "./components/KnowledgePanel";
import { ResultSummary } from "./components/ResultSummary";
import { usePracticeSession } from "./hooks/usePracticeSession";
import { computeOutcomes, computeSummary } from "./lib";
import { usePracticeStore } from "./store/usePracticeStore";

type Confirmation = { kind: "submit"; unanswered: number } | { kind: "reset" } | null;

interface PracticeLoaderData {
    template: Template;
    libraryHref: string;
    editHref: string;
    documentTitle: string;
}

function getScrollBehavior(): ScrollBehavior {
    const supportsReducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return supportsReducedMotion ? "auto" : "smooth";
}

export function PracticePage() {
    const { documentTitle, editHref, libraryHref, template } =
        useLoaderData() as PracticeLoaderData;
    const pageTitle = documentTitle;

    const { isStale, outcomes, questions, session, storageError, summary } =
        usePracticeSession(template);
    const [confirmation, setConfirmation] = useState<Confirmation>(null);
    const [announcement, setAnnouncement] = useState("");
    const flushers = useRef(new Map<string, () => void>());
    const resultRef = useRef<HTMLElement>(null);
    const shouldFocusResult = useRef(false);
    const answeredCount = useMemo(
        () =>
            questions.filter((question) =>
                isAnswered(question, session?.answers[question.id]),
            ).length,
        [questions, session?.answers],
    );
    const questionOrder = useMemo(
        () => template.questions.map((question) => question.id),
        [template.questions],
    );
    const isSubmitted = session?.status === "submitted";

    const registerFlush = useCallback(
        (questionId: string, flush: (() => void) | null) => {
            if (flush) flushers.current.set(questionId, flush);
            else flushers.current.delete(questionId);
        },
        [],
    );

    const flushPendingAnswers = useCallback(() => {
        flushers.current.forEach((flush) => flush());
    }, []);

    const submitNow = useCallback(() => {
        flushPendingAnswers();
        const questionIds = questions.map((question) => question.id);
        usePracticeStore.getState().submit(template.id, questionIds);
        const submittedSession = usePracticeStore.getState().sessions[template.id];
        if (submittedSession) {
            const result = computeSummary(computeOutcomes(questions, submittedSession));
            setAnnouncement(
                `Đã chấm điểm: ${formatPoints(result.score)} trên ${formatPoints(result.maxScore)} điểm.`,
            );
        }
        shouldFocusResult.current = true;
        setConfirmation(null);
    }, [flushPendingAnswers, questions, template.id]);

    const handleSubmit = () => {
        flushPendingAnswers();
        const currentSession = usePracticeStore.getState().sessions[template.id];
        if (!currentSession) return;
        const unanswered = questions.filter(
            (question) => !isAnswered(question, currentSession.answers[question.id]),
        ).length;
        if (unanswered > 0) setConfirmation({ kind: "submit", unanswered });
        else submitNow();
    };

    const resetNow = useCallback(() => {
        usePracticeStore.getState().reset(template);
        setAnnouncement("Đã bắt đầu lại.");
        setConfirmation(null);
        shouldFocusResult.current = false;
        window.scrollTo({
            top: 0,
            behavior: getScrollBehavior(),
        });
    }, [template]);

    const handleReset = () => {
        flushPendingAnswers();
        const current = usePracticeStore.getState().sessions[template.id];
        const hasActivity = Boolean(
            current &&
            (Object.keys(current.answers).length > 0 ||
                current.checkedIds.length > 0 ||
                current.status === "submitted"),
        );
        if (hasActivity) setConfirmation({ kind: "reset" });
        else resetNow();
    };

    useEffect(() => {
        if (template.status !== "draft" && !session?.startedAt) return;
        document.getElementById("practice-page-title")?.focus();
    }, [session?.startedAt, template.status]);

    useEffect(() => {
        if (!isSubmitted || !shouldFocusResult.current) return;
        shouldFocusResult.current = false;
        requestAnimationFrame(() => {
            resultRef.current?.scrollIntoView?.({
                block: "start",
                behavior: getScrollBehavior(),
            });
            resultRef.current?.focus();
        });
    }, [isSubmitted]);

    if (template.status === "draft") {
        return (
            <div className="grid gap-section">
                <PageHeader
                    title={pageTitle}
                    description="Bài học nháp chưa sẵn sàng để thực hành."
                    headingId="practice-page-title"
                    headingTabIndex={-1}
                />
                <Alert variant="warning">
                    Bài học này đang là bản nháp nên chưa thể thực hành.
                </Alert>
                <div className="flex flex-wrap gap-gutter-sm">
                    <ButtonLink to={editHref}>Tiếp tục soạn</ButtonLink>
                    <ButtonLink to={libraryHref} variant="outline">
                        Về thư viện
                    </ButtonLink>
                </div>
            </div>
        );
    }

    const pageActions = (
        <div className="flex w-full flex-col gap-gutter-sm sm:w-auto sm:flex-row">
            <Button
                variant="primary"
                className="order-1"
                onClick={handleSubmit}
                disabled={isSubmitted || !session || questions.length === 0}
            >
                <FiCheckCircle aria-hidden="true" />
                Nộp bài &amp; chấm điểm
            </Button>
            <Button
                variant="outline"
                className="order-2"
                onClick={handleReset}
                disabled={!session}
            >
                <FiRotateCcw aria-hidden="true" />
                Làm lại
            </Button>
        </div>
    );

    return (
        <div className="grid gap-section">
            <PageHeader
                title={pageTitle}
                description={`Xem lại kiến thức trọng tâm bên trái và hoàn thành ${template.questions.length} bài tập tương ứng bên phải.`}
                actions={pageActions}
                headingId="practice-page-title"
                headingTabIndex={-1}
                className="[&>div>h1]:line-clamp-2"
            />
            {isStale && (
                <Alert
                    variant="warning"
                    onDismiss={() => usePracticeStore.getState().clearResetNotice()}
                >
                    Bài học đã được chỉnh sửa sau lần làm trước nên tiến độ cũ đã được đặt
                    lại.
                </Alert>
            )}
            {storageError && (
                <Alert variant="warning" title="Không thể lưu tiến độ">
                    Việc làm bài vẫn tiếp tục trong phiên này, nhưng tiến độ có thể không
                    được giữ lại khi tải lại trang.
                </Alert>
            )}
            <p className="sr-only" aria-live="polite">
                {announcement}
            </p>
            {session ? (
                <div className="grid items-start gap-gutter-lg lg:grid-cols-2">
                    <KnowledgePanel template={template} />
                    <div className="grid gap-gutter-md">
                        {isSubmitted && (
                            <ResultSummary
                                questions={questions}
                                questionOrder={questionOrder}
                                outcomes={outcomes}
                                summary={summary}
                                resultRef={resultRef}
                            />
                        )}
                        <ExercisePanel
                            questions={template.questions}
                            supportedQuestionCount={questions.length}
                            answeredCount={answeredCount}
                            templateId={template.id}
                            shuffleSeed={session.shuffleSeed}
                            onRegisterFlush={registerFlush}
                        />
                    </div>
                </div>
            ) : (
                <div className="flex justify-center py-section">
                    <Spinner label="Đang khôi phục tiến độ…" />
                </div>
            )}

            <Modal
                open={confirmation !== null}
                onClose={() => setConfirmation(null)}
                closeOnBackdrop={false}
                title={
                    confirmation?.kind === "submit"
                        ? "Còn câu chưa trả lời"
                        : "Xác nhận làm lại"
                }
                description={
                    confirmation?.kind === "submit"
                        ? `Còn ${confirmation.unanswered} câu chưa trả lời. Vẫn nộp bài và chấm điểm?`
                        : "Làm lại sẽ xóa toàn bộ câu trả lời và kết quả hiện tại. Tiếp tục?"
                }
                footer={
                    <>
                        <Button variant="outline" onClick={() => setConfirmation(null)}>
                            {confirmation?.kind === "submit" ? "Tiếp tục làm" : "Hủy"}
                        </Button>
                        <Button
                            variant={
                                confirmation?.kind === "reset" ? "danger" : "primary"
                            }
                            onClick={
                                confirmation?.kind === "submit" ? submitNow : resetNow
                            }
                        >
                            {confirmation?.kind === "submit" ? "Nộp bài" : "Làm lại"}
                        </Button>
                    </>
                }
            >
                <span className="sr-only">Xác nhận thao tác.</span>
            </Modal>
        </div>
    );
}
