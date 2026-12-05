import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { useMemo } from "react";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import { normalizeText } from "../../lib/normalizeText";
import type { QuestionPlayerProps, WordOrderQuestion } from "../../types";

export function WordOrderPlayer({
    disabled = false,
    wordOptions,
    onChange,
    question,
    result,
    value,
}: QuestionPlayerProps<WordOrderQuestion>) {
    const wordPool = useMemo(
        () =>
            wordOptions ?? [
                ...question.sentence
                    .normalize("NFC")
                    .trim()
                    .split(/\s+/u)
                    .filter(Boolean)
                    .map((text, index) => ({ id: `w${index}`, text })),
                ...question.distractors.map((text, index) => ({
                    id: `d${index}`,
                    text,
                })),
            ],
        [question.distractors, question.sentence, wordOptions],
    );
    const selectedIds = Array.isArray(value) ? value : [];
    const selected = selectedIds
        .map((id) => wordPool.find((token) => token.id === id))
        .filter((token): token is NonNullable<typeof token> => token !== undefined);
    const selectedSet = new Set(selectedIds);
    const selectedSentence = selected.map((token) => token.text).join(" ");
    const answerIsCorrect =
        normalizeText(selectedSentence) === normalizeText(question.sentence);

    return (
        <fieldset className="grid gap-gutter-md">
            <legend className="sr-only">Sắp xếp các từ</legend>
            <QuestionPrompt prompt={question.prompt} />
            <div
                aria-label="Câu trả lời của bạn"
                aria-live="polite"
                className={`flex min-h-12 flex-wrap gap-gutter-xs rounded-default p-gutter-sm ${
                    result
                        ? answerIsCorrect
                            ? "border border-secondary bg-secondary-container/30"
                            : "border border-error bg-error-container/40"
                        : "border border-outline-variant bg-surface-container-low"
                }`}
            >
                {selected.map((token, index) => (
                    <button
                        key={token.id}
                        type="button"
                        disabled={disabled}
                        aria-label={`Bỏ từ ${token.text} khỏi câu trả lời vị trí ${index + 1}`}
                        onClick={() =>
                            onChange(selectedIds.filter((id) => id !== token.id))
                        }
                        className="rounded-default bg-primary-container px-gutter-sm py-gutter-xs text-on-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {token.text}
                    </button>
                ))}
                {selectedIds.length === 0 && (
                    <span className="self-center text-body-sm text-on-surface-variant">
                        Nhấp vào từng thẻ bên dưới để sắp xếp…
                    </span>
                )}
            </div>
            {result && (
                <p
                    role="status"
                    className={`flex items-center gap-gutter-xs text-body-sm ${
                        answerIsCorrect ? "text-secondary" : "text-error"
                    }`}
                >
                    {answerIsCorrect ? (
                        <FiCheckCircle aria-hidden="true" className="size-5" />
                    ) : (
                        <FiXCircle aria-hidden="true" className="size-5" />
                    )}
                    {answerIsCorrect ? "Thứ tự đúng" : "Thứ tự chưa đúng"}
                </p>
            )}
            {selectedIds.length > 0 && (
                <button
                    type="button"
                    disabled={disabled}
                    onClick={() => onChange([])}
                    className="min-h-10 justify-self-start rounded-default px-gutter-sm text-label-md text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"
                >
                    Xóa hết
                </button>
            )}
            <div aria-label="Các từ có thể chọn" className="flex flex-wrap gap-gutter-xs">
                {wordPool.map((token) => {
                    const isUsed = selectedSet.has(token.id);
                    return (
                        <button
                            key={token.id}
                            type="button"
                            disabled={disabled || isUsed}
                            onClick={() => onChange([...selectedIds, token.id])}
                            className="rounded-default border border-outline-variant bg-surface-container-lowest px-gutter-sm py-gutter-xs text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            {token.text}
                        </button>
                    );
                })}
            </div>
        </fieldset>
    );
}
