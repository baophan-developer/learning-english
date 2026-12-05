import type { Ref } from "react";
import { formatPoints } from "@/features/exercises";
import type { Question } from "@/features/exercises";
import type { PracticeSummary, QuestionOutcome } from "../types";

const stateLabels: Record<QuestionOutcome["state"], string> = {
    unanswered: "Chưa trả lời",
    correct: "Đúng",
    partial: "Đúng một phần",
    incorrect: "Sai",
    "self-pass": "Tự đánh giá: Đạt",
    "self-fail": "Tự đánh giá: Chưa đạt",
    "self-pending": "Chưa tự đánh giá",
};

interface ResultSummaryProps {
    questions: readonly Question[];
    questionOrder: readonly string[];
    outcomes: readonly QuestionOutcome[];
    summary: PracticeSummary;
    resultRef: Ref<HTMLElement>;
}

export function ResultSummary({
    outcomes,
    questions,
    questionOrder,
    resultRef,
    summary,
}: ResultSummaryProps) {
    const questionById = new Map(questions.map((question) => [question.id, question]));

    return (
        <section
            ref={resultRef}
            tabIndex={-1}
            aria-labelledby="practice-result-heading"
            className="grid gap-gutter-md rounded-lg border border-primary/30 bg-primary-container/15 p-gutter-md focus-visible:outline-2 focus-visible:outline-primary"
        >
            <header>
                <h2
                    id="practice-result-heading"
                    className="font-serif text-headline-md text-on-surface"
                >
                    Kết quả: {formatPoints(summary.score)}/
                    {formatPoints(summary.maxScore)} điểm (
                    {formatPoints(summary.percentage)}%)
                </h2>
            </header>
            <p className="text-body-md text-on-surface">
                Đúng {summary.correct} · Một phần {summary.partial} · Sai{" "}
                {summary.incorrect} · Chưa trả lời {summary.unanswered}
            </p>
            {(summary.selfPass > 0 ||
                summary.selfFail > 0 ||
                summary.selfPending > 0) && (
                <p className="text-body-md text-on-surface">
                    Tự đánh giá {summary.selfPass + summary.selfFail} · Chưa tự đánh giá{" "}
                    {summary.selfPending}
                </p>
            )}
            {summary.selfPending > 0 && (
                <p className="text-body-sm text-on-surface-variant">
                    Chưa tự đánh giá nên chưa được tính điểm.
                </p>
            )}
            <ol className="grid gap-gutter-xs">
                {outcomes.map((outcome) => {
                    const question = questionById.get(outcome.questionId);
                    if (!question) return null;
                    const questionNumber = questionOrder.indexOf(question.id) + 1;
                    return (
                        <li
                            key={outcome.questionId}
                            className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline-variant/70 pt-gutter-sm"
                        >
                            <span className="text-body-md text-on-surface">
                                Câu {questionNumber}: {stateLabels[outcome.state]} ·{" "}
                                {formatPoints(outcome.score)}/
                                {formatPoints(outcome.maxScore)} điểm
                            </span>
                            <a
                                href={`#practice-question-${question.id}`}
                                className="min-h-10 inline-flex items-center rounded-default px-gutter-sm text-label-md text-primary hover:bg-primary-container/20 focus-visible:outline-2 focus-visible:outline-primary"
                                aria-label={`Xem lại câu ${questionNumber}`}
                            >
                                Xem lại
                            </a>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
