import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import type { QuestionAnswer, QuestionGrade, SingleChoiceQuestion } from "../../types";

export interface SingleChoicePlayerProps {
    question: SingleChoiceQuestion;
    value: QuestionAnswer;
    onChange: (answer: QuestionAnswer) => void;
    disabled?: boolean;
    result?: QuestionGrade;
}

export function SingleChoicePlayer({
    disabled = false,
    onChange,
    question,
    result,
    value,
}: SingleChoicePlayerProps) {
    const selected = typeof value === "string" ? value : "";
    const correctId = result ? question.correctOptionId : undefined;
    return (
        <fieldset className="grid gap-gutter-md">
            <legend className="sr-only">Chọn một đáp án</legend>
            <QuestionPrompt prompt={question.prompt} />
            <div
                role="radiogroup"
                aria-label="Các phương án trả lời"
                className="grid gap-gutter-sm"
            >
                {question.options.map((option, index) => {
                    const checked = selected === option.id;
                    const optionIsCorrect = result ? option.id === correctId : false;
                    const statusClass = result
                        ? optionIsCorrect
                            ? "border-secondary bg-secondary-container/30"
                            : checked
                              ? "border-error bg-error-container/40"
                              : "border-outline-variant bg-surface-container-lowest"
                        : "border-outline-variant bg-surface-container-lowest has-[:checked]:border-primary has-[:checked]:bg-primary-container/20";
                    return (
                        <label
                            key={option.id}
                            className={`flex min-h-12 cursor-pointer items-center gap-gutter-sm rounded-default border p-gutter-sm transition-colors focus-within:outline-2 focus-within:outline-primary ${statusClass} ${disabled ? "cursor-not-allowed opacity-70" : ""}`}
                        >
                            <input
                                type="radio"
                                name={`${question.id}-answer`}
                                value={option.id}
                                checked={checked}
                                disabled={disabled}
                                onChange={(event) => onChange(event.currentTarget.value)}
                                className="size-5 shrink-0 accent-primary"
                            />
                            <span className="flex-1 text-body-md text-on-surface">
                                {option.text || `Phương án ${index + 1}`}
                            </span>
                            {result && optionIsCorrect && (
                                <FiCheckCircle
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-secondary"
                                />
                            )}
                            {result && checked && !optionIsCorrect && (
                                <FiXCircle
                                    aria-hidden="true"
                                    className="size-5 shrink-0 text-error"
                                />
                            )}
                            {result && optionIsCorrect && (
                                <span className="sr-only">Đáp án đúng</span>
                            )}
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
