import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import { Select } from "@/shared/components/ui";
import type { MatchingQuestion, QuestionPlayerProps } from "../../types";

export function MatchingPlayer({
    disabled = false,
    matchingOptions,
    onChange,
    question,
    result,
    value,
}: QuestionPlayerProps<MatchingQuestion>) {
    const selected =
        value && typeof value === "object" && !Array.isArray(value) ? value : {};

    const options =
        matchingOptions ??
        question.pairs.map((pair) => ({ id: pair.id, text: pair.right }));

    return (
        <fieldset className="grid gap-gutter-md">
            <legend className="sr-only">Ghép mỗi vế trái với một vế phải</legend>
            <QuestionPrompt prompt={question.prompt} />
            <div className="grid gap-gutter-sm">
                {question.pairs.map((pair, index) => {
                    const selectedId = selected[pair.id] ?? "";
                    const isCorrect = result ? selectedId === pair.id : false;
                    return (
                        <div
                            key={pair.id}
                            className={`grid items-center gap-gutter-md rounded-default p-gutter-sm sm:grid-cols-2 ${
                                result
                                    ? isCorrect
                                        ? "bg-secondary-container/30"
                                        : "bg-error-container/40"
                                    : "bg-surface-container-low"
                            }`}
                        >
                            <p className="flex items-center gap-gutter-xs text-body-md text-on-surface">
                                <span>
                                    {index + 1}. {pair.left}
                                </span>
                                {result &&
                                    (isCorrect ? (
                                        <FiCheckCircle
                                            aria-hidden="true"
                                            className="size-5 shrink-0 text-secondary"
                                        />
                                    ) : (
                                        <FiXCircle
                                            aria-hidden="true"
                                            className="size-5 shrink-0 text-error"
                                        />
                                    ))}
                                {result && (
                                    <span className="sr-only">
                                        {isCorrect ? "Nối đúng" : "Nối chưa đúng"}
                                    </span>
                                )}
                            </p>
                            <Select
                                label={`Nối với: ${pair.left || `Vế trái ${index + 1}`}`}
                                labelHidden
                                value={selectedId}
                                disabled={disabled}
                                onChange={(event) =>
                                    onChange({
                                        ...selected,
                                        [pair.id]: event.currentTarget.value,
                                    })
                                }
                            >
                                <option value="">-- Chọn vế nối --</option>
                                {options.map((option) => {
                                    const usedByAnotherPair = Object.entries(
                                        selected,
                                    ).some(
                                        ([selectedPairId, selectedOptionId]) =>
                                            selectedPairId !== pair.id &&
                                            selectedOptionId === option.id,
                                    );
                                    return (
                                        <option
                                            key={option.id}
                                            value={option.id}
                                            disabled={usedByAnotherPair}
                                        >
                                            {option.text}
                                        </option>
                                    );
                                })}
                            </Select>
                        </div>
                    );
                })}
            </div>
        </fieldset>
    );
}
