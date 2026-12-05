import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import type { MultipleChoiceQuestion, QuestionAnswer, QuestionGrade } from "../../types";

export interface MultipleChoicePlayerProps {
    question: MultipleChoiceQuestion;
    value: QuestionAnswer;
    onChange: (answer: QuestionAnswer) => void;
    disabled?: boolean;
    result?: QuestionGrade;
}

export function MultipleChoicePlayer({
    disabled = false,
    onChange,
    question,
    result,
    value,
}: MultipleChoicePlayerProps) {
    const selectedIds = new Set(Array.isArray(value) ? value : []);

    return (
        <fieldset className="grid gap-gutter-md">
            <legend className="sr-only">Chọn các đáp án đúng</legend>
            <QuestionPrompt prompt={question.prompt} />
            <div className="grid gap-gutter-sm">
                {question.options.map((option, index) => {
                    const checked = selectedIds.has(option.id);
                    const optionIsCorrect = option.correct;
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
                                type="checkbox"
                                name={`${question.id}-option`}
                                value={option.id}
                                checked={checked}
                                disabled={disabled}
                                onChange={(event) => {
                                    const nextSelected = new Set(selectedIds);
                                    if (event.currentTarget.checked) {
                                        nextSelected.add(option.id);
                                    } else {
                                        nextSelected.delete(option.id);
                                    }
                                    onChange([...nextSelected]);
                                }}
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
                            {result && (
                                <span className="sr-only">
                                    {optionIsCorrect
                                        ? "Đáp án đúng"
                                        : checked
                                          ? "Đã chọn nhưng chưa đúng"
                                          : ""}
                                </span>
                            )}
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
