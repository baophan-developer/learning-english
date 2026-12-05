import { useFormContext, useWatch } from "react-hook-form";
import { SelectField } from "@/shared/components/form";
import { Button, InputField } from "@/shared/components/ui";
import type { TranslationQuestion } from "../../types";

export function TranslationEditor() {
    const { control, getFieldState, register, setValue } =
        useFormContext<TranslationQuestion>();
    const references = useWatch({ control, name: "references" }) ?? [];

    return (
        <div className="grid gap-gutter-md">
            <SelectField<TranslationQuestion>
                control={control}
                name="direction"
                label="Chiều dịch"
                required
            >
                <option value="en-vi">Anh → Việt</option>
                <option value="vi-en">Việt → Anh</option>
            </SelectField>
            <fieldset className="grid gap-gutter-sm">
                <legend className="text-label-lg text-on-surface">Bản dịch mẫu</legend>
                {references.map((_, index) => {
                    const name = `references.${index}` as const;
                    return (
                        <div
                            key={`reference-${index}`}
                            className="grid items-end gap-gutter-sm sm:grid-cols-[minmax(0,1fr)_auto]"
                        >
                            <InputField
                                {...register(name)}
                                label={`Bản dịch mẫu ${index + 1}`}
                                required
                                error={getFieldState(name).error?.message}
                            />
                            <Button
                                type="button"
                                variant="transparent"
                                disabled={references.length <= 1}
                                aria-label={`Xóa bản dịch mẫu ${index + 1}`}
                                onClick={() =>
                                    setValue(
                                        "references",
                                        references.filter(
                                            (_, itemIndex) => itemIndex !== index,
                                        ),
                                        {
                                            shouldDirty: true,
                                            shouldValidate: true,
                                        },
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
                    onClick={() =>
                        setValue("references", [...references, ""], {
                            shouldDirty: true,
                            shouldValidate: true,
                        })
                    }
                    className="justify-self-start"
                >
                    Thêm bản dịch mẫu
                </Button>
                {getFieldState("references").error?.message && (
                    <p role="alert" className="text-body-sm text-error">
                        {getFieldState("references").error?.message}
                    </p>
                )}
            </fieldset>
        </div>
    );
}
