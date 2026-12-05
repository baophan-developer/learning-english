import { useRef } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { InputField } from "@/shared/components/ui";
import { MAX_OPTIONS, MIN_OPTIONS } from "../../constants";
import { createId } from "@/shared/lib/id";
import type { SingleChoiceQuestion } from "../../types";

export function SingleChoiceEditor() {
    const { control, getFieldState, register } = useFormContext<SingleChoiceQuestion>();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "options",
        keyName: "fieldKey",
    });
    const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
    const correctOptionError = getFieldState("correctOptionId").error?.message;
    const optionsError = getFieldState("options").error?.message;
    const correctOptionRegistration = register("correctOptionId");

    const addOption = () => {
        if (fields.length >= MAX_OPTIONS) return;
        append({ id: createId(), text: "" });
        window.requestAnimationFrame(() => inputRefs.current[fields.length]?.focus());
    };

    return (
        <fieldset className="grid gap-gutter-sm">
            <legend className="text-label-lg text-on-surface">Các lựa chọn đáp án</legend>
            {fields.map((field, index) => {
                const textName = `options.${index}.text` as const;
                const textError = getFieldState(textName).error?.message;
                const textRegistration = register(textName);

                return (
                    <div
                        key={field.fieldKey}
                        className="grid items-start gap-gutter-sm sm:grid-cols-[minmax(0,1fr)_auto_auto]"
                    >
                        <InputField
                            {...textRegistration}
                            ref={(element) => {
                                textRegistration.ref(element);
                                inputRefs.current[index] = element;
                            }}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") {
                                    event.preventDefault();
                                    addOption();
                                }
                            }}
                            label={`Phương án ${index + 1}`}
                            error={textError}
                        />
                        <label className="mt-gutter-lg inline-flex min-h-10 cursor-pointer items-center gap-gutter-sm text-label-md text-on-surface">
                            <input
                                {...correctOptionRegistration}
                                type="radio"
                                value={field.id}
                                aria-label={`Chọn phương án ${index + 1} là đáp án đúng`}
                                className="size-5 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            />
                            Đáp án đúng
                        </label>
                        <button
                            type="button"
                            disabled={fields.length <= MIN_OPTIONS}
                            onClick={() => remove(index)}
                            aria-label={`Xóa phương án ${index + 1}`}
                            className="mt-gutter-lg min-h-10 rounded-default px-gutter-sm text-label-md text-error hover:bg-error-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Xóa
                        </button>
                    </div>
                );
            })}
            {(optionsError || correctOptionError) && (
                <p role="alert" className="text-body-sm text-error">
                    {optionsError ?? correctOptionError}
                </p>
            )}
            <button
                type="button"
                onClick={addOption}
                disabled={fields.length >= MAX_OPTIONS}
                className="min-h-10 justify-self-start rounded-default border border-outline-variant px-gutter-md text-label-lg text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
                Thêm lựa chọn
            </button>
        </fieldset>
    );
}
