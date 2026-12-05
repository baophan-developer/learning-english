import { FiCheckCircle, FiHelpCircle, FiXCircle } from "react-icons/fi";
import { formatPoints } from "../lib/points";
import type { QuestionGrade } from "../types";

export interface QuestionFeedbackProps {
    grade: QuestionGrade;
    correctAnswers: string[];
    explanation?: string;
    assessment?: "pass" | "fail";
    onAssessmentChange?: (assessment: "pass" | "fail") => void;
    id?: string;
    tabIndex?: number;
}

export function QuestionFeedback({
    assessment,
    correctAnswers,
    explanation,
    grade,
    id,
    onAssessmentChange,
    tabIndex = -1,
}: QuestionFeedbackProps) {
    if (grade.status === "self-check") {
        return (
            <section
                id={id}
                role="status"
                tabIndex={tabIndex}
                className="grid gap-gutter-sm rounded-default border border-tertiary/40 bg-tertiary-container/15 p-gutter-md text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
            >
                <p className="flex items-center gap-gutter-sm text-label-lg">
                    <FiHelpCircle aria-hidden="true" className="size-5" />
                    Hãy so sánh với đáp án mẫu
                </p>
                <div>
                    <p className="text-label-md">Đáp án mẫu</p>
                    <ul className="list-inside list-disc">
                        {correctAnswers.map((answer, index) => (
                            <li key={`${index}-${answer}`}>{answer}</li>
                        ))}
                    </ul>
                </div>
                {explanation && (
                    <p>
                        <strong>Giải thích:</strong> {explanation}
                    </p>
                )}
                {onAssessmentChange && (
                    <div
                        role="group"
                        aria-label="Tự đánh giá"
                        className="flex flex-wrap items-center gap-gutter-sm"
                    >
                        <span className="text-label-md">Tự đánh giá:</span>
                        <button
                            type="button"
                            aria-pressed={assessment === "pass"}
                            onClick={() => onAssessmentChange("pass")}
                            className="min-h-10 rounded-default border border-outline-variant px-gutter-md text-label-lg aria-pressed:border-primary aria-pressed:bg-secondary-container focus-visible:outline-2 focus-visible:outline-primary"
                        >
                            Đạt
                        </button>
                        <button
                            type="button"
                            aria-pressed={assessment === "fail"}
                            onClick={() => onAssessmentChange("fail")}
                            className="min-h-10 rounded-default border border-outline-variant px-gutter-md text-label-lg aria-pressed:border-error aria-pressed:bg-error-container focus-visible:outline-2 focus-visible:outline-primary"
                        >
                            Chưa đạt
                        </button>
                    </div>
                )}
            </section>
        );
    }

    const correct = grade.status === "correct";
    const partial = grade.status === "partial";
    const Icon = correct ? FiCheckCircle : FiXCircle;
    const label = correct
        ? "Chính xác"
        : partial
          ? `Đúng một phần · ${formatPoints(grade.score)}/${formatPoints(grade.maxScore)} điểm`
          : "Chưa đúng";

    return (
        <section
            id={id}
            role="status"
            tabIndex={tabIndex}
            className={`grid gap-gutter-sm rounded-default border p-gutter-md focus-visible:outline-2 focus-visible:outline-primary ${
                correct
                    ? "border-secondary/30 bg-secondary-container/40 text-on-surface"
                    : partial
                      ? "border-tertiary/40 bg-tertiary-container/15 text-on-surface"
                      : "border-error/30 bg-error-container/40 text-on-surface"
            }`}
        >
            <p className="flex items-center gap-gutter-sm text-label-lg">
                <Icon aria-hidden="true" className="size-5" />
                {label}
            </p>
            <div>
                <p className="text-label-md">Đáp án đúng</p>
                <ul className="list-inside list-disc">
                    {correctAnswers.map((answer, index) => (
                        <li key={`${index}-${answer}`}>{answer}</li>
                    ))}
                </ul>
            </div>
            {explanation && (
                <p>
                    <strong>Giải thích:</strong> {explanation}
                </p>
            )}
        </section>
    );
}
