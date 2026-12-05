import { useEffect } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Button, InputField } from "@/shared/components/ui";
import { createId } from "@/shared/lib/id";
import { countBlanks, synchronizeBlankAnswers } from "../../lib/blanks";
import type { FillBlankQuestion } from "../../types";

function createBlank(): FillBlankQuestion["blanks"][number] {
    return { id: createId(), answers: [""] };
}

export function FillBlankEditor() {
    const { control, getFieldState, getValues, register, setValue } =
        useFormContext<FillBlankQuestion>();
    const prompt = useWatch({ control, name: "prompt" }) ?? "";
    const blanks = useWatch({ control, name: "blanks" }) ?? [];

    useEffect(() => {
        const currentBlanks = getValues("blanks");
        if (countBlanks(prompt) === currentBlanks.length) return;
        setValue("blanks", synchronizeBlankAnswers(prompt, currentBlanks, createBlank), {
            shouldDirty: true,
            shouldValidate: true,
        });
    }, [getValues, prompt, setValue]);

    const insertBlank = () => {
        const promptInput = document.getElementById("question-prompt");
        const input = promptInput instanceof HTMLInputElement ? promptInput : null;
        const currentPrompt = getValues("prompt");
        const start = input?.selectionStart ?? currentPrompt.length;
        const end = input?.selectionEnd ?? start;
        const nextPrompt =
            currentPrompt.slice(0, start) + "___" + currentPrompt.slice(end);

        setValue("prompt", nextPrompt, {
            shouldDirty: true,
            shouldTouch: true,
            shouldValidate: true,
        });
        setValue(
            "blanks",
            synchronizeBlankAnswers(nextPrompt, getValues("blanks"), createBlank),
            { shouldDirty: true, shouldValidate: true },
        );
        window.requestAnimationFrame(() => {
            input?.focus();
            input?.setSelectionRange(start + 3, start + 3);
        });
    };

    const updateAnswers = (index: number, answers: string[]) => {
        setValue(`blanks.${index}.answers`, answers, {
            shouldDirty: true,
            shouldValidate: true,
        });
    };

    return (
        <div className="grid gap-gutter-md">
            <Button
                type="button"
                variant="outline"
                onClick={insertBlank}
                className="justify-self-start"
            >
                Chèn chỗ trống
            </Button>
            {blanks.map((blank, index) => (
                <fieldset
                    key={blank.id}
                    className="grid gap-gutter-sm rounded-default border border-outline-variant p-gutter-md"
                >
                    <legend className="px-gutter-xs text-label-lg text-on-surface">
                        Chỗ trống {index + 1}
                    </legend>
                    <InputField
                        {...register(`blanks.${index}.placeholder`)}
                        label="Placeholder của chỗ trống"
                        placeholder="Điền từ…"
                        maxLength={30}
                    />
                    {blank.answers.map((_, answerIndex) => {
                        const name = `blanks.${index}.answers.${answerIndex}` as const;
                        return (
                            <div
                                key={`${blank.id}-${answerIndex}`}
                                className="grid items-end gap-gutter-sm sm:grid-cols-[minmax(0,1fr)_auto]"
                            >
                                <InputField
                                    {...register(name)}
                                    label={`Đáp án chấp nhận ${answerIndex + 1}`}
                                    required
                                    error={getFieldState(name).error?.message}
                                />
                                <Button
                                    type="button"
                                    variant="transparent"
                                    disabled={blank.answers.length <= 1}
                                    aria-label={`Xóa đáp án chấp nhận ${answerIndex + 1} của chỗ trống ${index + 1}`}
                                    onClick={() =>
                                        updateAnswers(
                                            index,
                                            blank.answers.filter(
                                                (_, itemIndex) =>
                                                    itemIndex !== answerIndex,
                                            ),
                                        )
                                    }
                                    className="text-error"
                                >
                                    Xóa
                                </Button>
                            </div>
                        );
                    })}
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => updateAnswers(index, [...blank.answers, ""])}
                        className="justify-self-start"
                    >
                        Thêm đáp án thay thế
                    </Button>
                </fieldset>
            ))}
            {getFieldState("blanks").error?.message && (
                <p role="alert" className="text-body-sm text-error">
                    {getFieldState("blanks").error?.message}
                </p>
            )}
        </div>
    );
}
