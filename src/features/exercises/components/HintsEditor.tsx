import { useFieldArray, useFormContext } from "react-hook-form";
import { Accordion, Button, InputField, Textarea } from "@/shared/components/ui";
import { createId } from "@/shared/lib/id";
import { MAX_HINTS } from "../constants";
import type { Question } from "../types";

export function HintsEditor() {
    const { control, getFieldState, register } = useFormContext<Question>();
    const { append, fields, remove } = useFieldArray({
        control,
        name: "hints",
        keyName: "fieldKey",
    });
    const explanationError = getFieldState("explanation").error?.message;

    const content = (
        <div className="grid gap-gutter-md">
            {fields.map((field, index) => {
                const kindName = `hints.${index}.kind` as const;
                const contentName = `hints.${index}.content` as const;
                const contentError = getFieldState(contentName).error?.message;

                return (
                    <div
                        key={field.fieldKey}
                        className="grid items-end gap-gutter-sm sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]"
                    >
                        <label className="grid gap-gutter-xs text-label-md text-on-surface">
                            Loại gợi ý
                            <select
                                {...register(kindName)}
                                aria-label={`Loại gợi ý ${index + 1}`}
                                className="min-h-12 rounded-default border border-outline-variant bg-surface-container-lowest px-gutter-sm text-body-md text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                            >
                                <option value="vocabulary">Từ vựng</option>
                                <option value="grammar">Ngữ pháp</option>
                            </select>
                        </label>
                        <InputField
                            {...register(contentName)}
                            label={`Nội dung gợi ý ${index + 1}`}
                            error={contentError}
                        />
                        <Button
                            type="button"
                            variant="transparent"
                            aria-label={`Xóa gợi ý ${index + 1}`}
                            onClick={() => remove(index)}
                        >
                            Xóa
                        </Button>
                    </div>
                );
            })}
            <Button
                type="button"
                variant="outline"
                disabled={fields.length >= MAX_HINTS}
                onClick={() =>
                    append({ id: createId(), kind: "vocabulary", content: "" })
                }
                className="justify-self-start"
            >
                Thêm gợi ý
            </Button>
            <Textarea
                {...register("explanation")}
                label="Giải thích"
                rows={3}
                error={explanationError}
            />
        </div>
    );

    return (
        <Accordion
            items={[
                {
                    value: "hints",
                    title: "Gợi ý và giải thích (tùy chọn)",
                    content,
                },
            ]}
            label="Gợi ý và giải thích"
            className="border-0"
        />
    );
}
