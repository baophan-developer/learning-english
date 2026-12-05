import { BlankInput } from "../../components/BlankInput";
import { normalizeText } from "../../lib/normalizeText";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import type { FillBlankQuestion, QuestionPlayerProps } from "../../types";

export function FillBlankPlayer({
    disabled = false,
    onChange,
    question,
    result,
    value,
    onBlur,
}: QuestionPlayerProps<FillBlankQuestion>) {
    const answers =
        value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const segments = question.prompt.split("___");

    return (
        <fieldset className="grid gap-gutter-sm">
            <legend className="sr-only">Điền vào chỗ trống</legend>
            <QuestionPrompt prompt={question.prompt} />
            <p className="rounded-md bg-surface-container-low p-gutter-md text-body-md leading-relaxed">
                {segments.map((segment, index) => {
                    const blank = question.blanks[index];
                    const blankId = blank?.id ?? `blank-${index + 1}`;
                    const answer = answers[blankId] ?? "";
                    const correct = blank?.answers.some(
                        (accepted) => normalizeText(accepted) === normalizeText(answer),
                    );
                    return (
                        <span key={`${question.id}-segment-${index}`}>
                            {segment}
                            {index < segments.length - 1 && (
                                <BlankInput
                                    aria-label={`Chỗ trống ${index + 1}`}
                                    value={answer}
                                    placeholder={blank?.placeholder || "Điền từ…"}
                                    disabled={disabled}
                                    status={
                                        result
                                            ? correct
                                                ? "correct"
                                                : "incorrect"
                                            : "idle"
                                    }
                                    feedback={
                                        result && !correct && blank
                                            ? `Đáp án đúng: ${blank.answers.join(" / ")}`
                                            : undefined
                                    }
                                    onBlur={onBlur}
                                    onChange={(event) =>
                                        onChange({
                                            ...answers,
                                            [blankId]: event.currentTarget.value,
                                        })
                                    }
                                />
                            )}
                        </span>
                    );
                })}
            </p>
        </fieldset>
    );
}
