import { useFieldArray, useFormContext } from "react-hook-form";
import { Button, InputField } from "@/shared/components/ui";
import { createId } from "@/shared/lib/id";
import type { MatchingQuestion } from "../../types";

export function MatchingEditor() {
    const { control, getFieldState, register } = useFormContext<MatchingQuestion>();
    const { append, fields, remove } = useFieldArray({
        control,
        name: "pairs",
        keyName: "fieldKey",
    });

    return (
        <fieldset className="grid gap-gutter-sm">
            <legend className="text-label-lg text-on-surface">Các cặp cần nối</legend>
            {fields.map((field, index) => {
                const leftName = `pairs.${index}.left` as const;
                const rightName = `pairs.${index}.right` as const;
                return (
                    <div
                        key={field.fieldKey}
                        className="grid items-start gap-gutter-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
                    >
                        <InputField
                            {...register(leftName)}
                            label={`Vế trái ${index + 1}`}
                            required
                            error={getFieldState(leftName).error?.message}
                        />
                        <InputField
                            {...register(rightName)}
                            label={`Vế phải ${index + 1}`}
                            required
                            error={getFieldState(rightName).error?.message}
                        />
                        <Button
                            type="button"
                            variant="transparent"
                            aria-label={`Xóa cặp ${index + 1}`}
                            disabled={fields.length <= 2}
                            onClick={() => remove(index)}
                            className="mt-gutter-lg text-error"
                        >
                            Xóa
                        </Button>
                    </div>
                );
            })}
            {getFieldState("pairs").error?.message && (
                <p role="alert" className="text-body-sm text-error">
                    {getFieldState("pairs").error?.message}
                </p>
            )}
            <Button
                type="button"
                variant="outline"
                disabled={fields.length >= 8}
                onClick={() => append({ id: createId(), left: "", right: "" })}
                className="justify-self-start"
            >
                Thêm cặp
            </Button>
        </fieldset>
    );
}
