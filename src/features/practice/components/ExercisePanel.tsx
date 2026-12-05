import { FiEdit3 } from "react-icons/fi";
import {
    formatPoints,
    isQuestionSupported,
    pointsToTenths,
    type Question,
} from "@/features/exercises";
import { EmptyState } from "@/shared/components/ui";
import type { UnsupportedQuestion } from "../types";
import { QuestionCard } from "./QuestionCard";

interface ExercisePanelProps {
    questions: readonly (Question | UnsupportedQuestion)[];
    supportedQuestionCount: number;
    answeredCount: number;
    templateId: string;
    shuffleSeed: number;
    onRegisterFlush: (questionId: string, flush: (() => void) | null) => void;
}

export function ExercisePanel({
    answeredCount,
    onRegisterFlush,
    questions,
    shuffleSeed,
    supportedQuestionCount,
    templateId,
}: ExercisePanelProps) {
    const supportedQuestions = questions.filter(isQuestionSupported);
    const totalPoints =
        supportedQuestions.reduce(
            (total, question) => total + pointsToTenths(question.points),
            0,
        ) / 10;
    const commonPoints =
        supportedQuestions.length > 0 &&
        supportedQuestions.every(
            (question) => question.points === supportedQuestions[0]?.points,
        )
            ? supportedQuestions[0]?.points
            : undefined;

    return (
        <section
            className="grid gap-gutter-md"
            aria-labelledby="practice-exercises-heading"
        >
            <header className="grid gap-gutter-sm rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <h2
                        id="practice-exercises-heading"
                        className="flex items-center gap-gutter-sm text-title-lg text-on-surface"
                    >
                        <FiEdit3 aria-hidden="true" className="size-5 text-primary" />
                        Bài thực hành tổng hợp
                    </h2>
                    <p className="text-body-sm text-on-surface-variant">
                        {questions.length} câu hỏi · Tổng {formatPoints(totalPoints)} điểm
                    </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    {commonPoints !== undefined && (
                        <span className="rounded-full bg-primary-container/30 px-gutter-sm py-1 text-label-sm text-on-surface">
                            {formatPoints(commonPoints)} điểm / câu
                        </span>
                    )}
                    <p className="text-label-md text-on-surface-variant">
                        Đã trả lời {answeredCount}/{supportedQuestionCount}
                    </p>
                </div>
            </header>

            {questions.length === 0 ? (
                <EmptyState icon={FiEdit3} title="Bài học này chưa có câu hỏi." />
            ) : (
                <ol className="grid list-none gap-gutter-md p-0">
                    {questions.map((question, index) => (
                        <QuestionCard
                            key={question.id}
                            question={question}
                            number={index + 1}
                            templateId={templateId}
                            shuffleSeed={shuffleSeed}
                            onRegisterFlush={onRegisterFlush}
                        />
                    ))}
                </ol>
            )}
        </section>
    );
}
