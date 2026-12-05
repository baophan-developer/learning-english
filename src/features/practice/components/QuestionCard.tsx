import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiCheck, FiRotateCcw } from "react-icons/fi";
import {
    describeCorrectAnswer,
    getQuestionPlayerOptions,
    getQuestionTypeLabel,
    gradeQuestion,
    isAnswered,
    isQuestionSupported,
    QuestionFeedback,
    HintBox,
    renderQuestionPlayer,
    usesDebouncedAnswer,
    formatPoints,
    type Question,
    type AnswerValue,
    type QuestionAnswer,
} from "@/features/exercises";
import type { UnsupportedQuestion } from "../types";
import { seededShuffle } from "../lib";
import { useDebouncedAnswer } from "../hooks/useDebouncedAnswer";
import { usePracticeStore } from "../store/usePracticeStore";
import { Button } from "@/shared/components/ui";

export interface QuestionCardProps {
    question: Question | UnsupportedQuestion;
    number: number;
    templateId: string;
    shuffleSeed: number;
    onRegisterFlush: (questionId: string, flush: (() => void) | null) => void;
}

function UnsupportedQuestionCard({
    number,
    question,
}: {
    number: number;
    question: UnsupportedQuestion;
}) {
    return (
        <li>
            <article
                aria-labelledby={`practice-question-title-${question.id}`}
                id={`practice-question-${question.id}`}
                className="grid gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md opacity-70"
            >
                <h3
                    id={`practice-question-title-${question.id}`}
                    className="text-label-lg text-on-surface"
                >
                    Câu {number} · {question.type}
                </h3>
                <p className="text-body-md text-on-surface-variant">
                    Dạng câu hỏi này chưa được hỗ trợ.
                </p>
            </article>
        </li>
    );
}

function QuestionCardComponent({
    number,
    onRegisterFlush,
    question,
    shuffleSeed,
    templateId,
}: QuestionCardProps) {
    if (!isQuestionSupported(question)) {
        return <UnsupportedQuestionCard number={number} question={question} />;
    }

    return (
        <SupportedQuestionCard
            number={number}
            onRegisterFlush={onRegisterFlush}
            question={question}
            shuffleSeed={shuffleSeed}
            templateId={templateId}
        />
    );
}

function SupportedQuestionCard({
    number,
    onRegisterFlush,
    question,
    shuffleSeed,
    templateId,
}: QuestionCardProps & { question: Question }) {
    const storedAnswer = usePracticeStore(
        (state) => state.sessions[templateId]?.answers[question.id],
    );
    const checked = usePracticeStore((state) =>
        state.sessions[templateId]?.checkedIds.includes(question.id),
    );
    const submitted = usePracticeStore(
        (state) => state.sessions[templateId]?.status === "submitted",
    );
    const assessment = usePracticeStore(
        (state) => state.sessions[templateId]?.selfAssessments[question.id],
    );
    const updateAnswer = useCallback(
        (answer: AnswerValue) =>
            usePracticeStore.getState().setAnswer(templateId, question.id, answer),
        [question.id, templateId],
    );
    const {
        value: draftAnswer,
        change: changeDraftAnswer,
        flush: flushAnswer,
    } = useDebouncedAnswer({
        value: storedAnswer,
        onCommit: updateAnswer,
    });
    const answer = usesDebouncedAnswer(question) ? draftAnswer : storedAnswer;
    const isTextAnswer = usesDebouncedAnswer(question);
    const [emptyError, setEmptyError] = useState(false);
    const [openHints, setOpenHints] = useState<string[]>([]);
    const cardRef = useRef<HTMLElement>(null);
    const feedbackRef = useRef<HTMLDivElement>(null);
    const showResult = Boolean(checked || submitted);
    const grade =
        showResult && isAnswered(question, answer)
            ? gradeQuestion(question, answer)
            : undefined;
    const options = useMemo(
        () => getQuestionPlayerOptions(question, shuffleSeed, seededShuffle),
        [question, shuffleSeed],
    );
    const correctAnswers = useMemo(() => describeCorrectAnswer(question), [question]);
    const headingId = `practice-question-title-${question.id}`;
    const feedbackId = `practice-question-feedback-${question.id}`;
    const hints = question.hints;
    const vocabularyHints = hints.filter((hint) => hint.kind === "vocabulary");
    const grammarHints = hints.filter((hint) => hint.kind === "grammar");
    const disabled = Boolean(checked || submitted);

    useEffect(() => {
        onRegisterFlush(question.id, flushAnswer);
        return () => {
            flushAnswer();
            onRegisterFlush(question.id, null);
        };
    }, [flushAnswer, onRegisterFlush, question.id]);

    useEffect(() => {
        if (showResult) feedbackRef.current?.focus();
    }, [showResult]);

    const handleChange = useCallback(
        (nextAnswer: QuestionAnswer) => {
            setEmptyError(false);
            if (nextAnswer === undefined) return;
            if (isTextAnswer) changeDraftAnswer(nextAnswer);
            else updateAnswer(nextAnswer);
        },
        [changeDraftAnswer, isTextAnswer, updateAnswer],
    );

    const handleCheck = () => {
        flushAnswer();
        if (!isAnswered(question, answer)) {
            setEmptyError(true);
            return;
        }
        setEmptyError(false);
        usePracticeStore.getState().checkQuestion(templateId, question.id);
    };

    const handleRetry = () => {
        usePracticeStore.getState().retryQuestion(templateId, question.id);
        setEmptyError(false);
        requestAnimationFrame(() => {
            cardRef.current
                ?.querySelector<HTMLElement>("input, select, textarea, button")
                ?.focus();
        });
    };

    const toggleHint = (kind: "vocabulary" | "grammar") => {
        setOpenHints((current) =>
            current.includes(kind)
                ? current.filter((item) => item !== kind)
                : [...current, kind],
        );
    };

    const displayScore =
        grade?.status === "self-check"
            ? assessment === "pass"
                ? grade.maxScore
                : 0
            : grade?.score;

    return (
        <li>
            <article
                ref={cardRef}
                aria-labelledby={headingId}
                id={`practice-question-${question.id}`}
                className="grid gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md"
            >
                <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                    <h3 id={headingId} className="text-label-lg text-on-surface">
                        Câu {number} · {getQuestionTypeLabel(question)}
                    </h3>
                    <span className="text-label-md text-on-surface-variant">
                        {displayScore === undefined
                            ? `${formatPoints(question.points)} điểm`
                            : `${formatPoints(displayScore)}/${formatPoints(question.points)} điểm`}
                    </span>
                </header>

                <div>
                    {renderQuestionPlayer(question, {
                        value: answer,
                        onChange: handleChange,
                        onBlur: isTextAnswer ? flushAnswer : undefined,
                        disabled,
                        result: grade,
                        ...options,
                    })}
                </div>

                {(vocabularyHints.length > 0 ||
                    grammarHints.length > 0 ||
                    !showResult ||
                    (checked && !submitted)) && (
                    <footer className="grid gap-gutter-sm border-t border-outline-variant pt-gutter-md">
                        {(vocabularyHints.length > 0 || grammarHints.length > 0) && (
                            <div className="flex flex-wrap gap-gutter-sm">
                                {vocabularyHints.length > 0 && (
                                    <button
                                        type="button"
                                        aria-expanded={openHints.includes("vocabulary")}
                                        aria-controls={`${question.id}-vocabulary-hint`}
                                        onClick={() => toggleHint("vocabulary")}
                                        className="min-h-10 rounded-default px-gutter-sm text-label-md text-primary hover:bg-primary-container/20 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        {openHints.includes("vocabulary")
                                            ? "Ẩn gợi ý từ vựng"
                                            : "Xem gợi ý từ vựng"}
                                    </button>
                                )}
                                {grammarHints.length > 0 && (
                                    <button
                                        type="button"
                                        aria-expanded={openHints.includes("grammar")}
                                        aria-controls={`${question.id}-grammar-hint`}
                                        onClick={() => toggleHint("grammar")}
                                        className="min-h-10 rounded-default px-gutter-sm text-label-md text-primary hover:bg-primary-container/20 focus-visible:outline-2 focus-visible:outline-primary"
                                    >
                                        {openHints.includes("grammar")
                                            ? "Ẩn gợi ý ngữ pháp"
                                            : "Xem gợi ý ngữ pháp"}
                                    </button>
                                )}
                            </div>
                        )}
                        {openHints.includes("vocabulary") && (
                            <HintBox
                                id={`${question.id}-vocabulary-hint`}
                                hints={hints}
                                kind="vocabulary"
                            />
                        )}
                        {openHints.includes("grammar") && (
                            <HintBox
                                id={`${question.id}-grammar-hint`}
                                hints={hints}
                                kind="grammar"
                            />
                        )}
                        {!showResult && (
                            <>
                                <Button
                                    variant="primary"
                                    className="w-full sm:w-auto"
                                    onClick={handleCheck}
                                >
                                    <FiCheck aria-hidden="true" />
                                    Kiểm tra
                                </Button>
                                {emptyError && (
                                    <p role="alert" className="text-body-sm text-error">
                                        Hãy trả lời trước khi kiểm tra.
                                    </p>
                                )}
                            </>
                        )}
                        {checked && !submitted && (
                            <Button
                                variant="outline"
                                className="w-full sm:w-auto"
                                onClick={handleRetry}
                            >
                                <FiRotateCcw aria-hidden="true" />
                                Làm lại câu này
                            </Button>
                        )}
                    </footer>
                )}

                {showResult && (
                    <div
                        ref={feedbackRef}
                        tabIndex={-1}
                        className="grid gap-gutter-sm focus-visible:outline-2 focus-visible:outline-primary"
                    >
                        {grade ? (
                            <QuestionFeedback
                                id={feedbackId}
                                grade={grade}
                                correctAnswers={correctAnswers}
                                explanation={question.explanation}
                                assessment={assessment}
                                onAssessmentChange={(nextAssessment) =>
                                    usePracticeStore
                                        .getState()
                                        .setSelfAssessment(
                                            templateId,
                                            question.id,
                                            nextAssessment,
                                        )
                                }
                            />
                        ) : (
                            <div
                                id={feedbackId}
                                role="status"
                                className="rounded-default bg-surface-container-low p-gutter-md text-body-md text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                            >
                                Chưa trả lời.
                            </div>
                        )}
                    </div>
                )}
            </article>
        </li>
    );
}

export const QuestionCard = memo(QuestionCardComponent);
