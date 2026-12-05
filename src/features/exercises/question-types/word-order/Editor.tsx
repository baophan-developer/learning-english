import { useFormContext, useWatch } from "react-hook-form";
import { TextareaField } from "@/shared/components/form";
import { Button, InputField } from "@/shared/components/ui";
import type { WordOrderQuestion } from "../../types";
import { shuffleWords } from "./shuffleWords";

export function WordOrderEditor() {
    const { control, getFieldState, register, setValue } =
        useFormContext<WordOrderQuestion>();
    const sentence = useWatch({ control, name: "sentence" }) ?? "";
    const distractors = useWatch({ control, name: "distractors" }) ?? [];
    const sentenceWords = sentence.trim().split(/\s+/u).filter(Boolean);
    const previewWords = shuffleWords(
        [...sentenceWords, ...distractors].filter(Boolean),
        "question-builder-preview",
    );

    return (
        <div className="grid gap-gutter-md">
            <TextareaField<WordOrderQuestion>
                control={control}
                name="sentence"
                label="Câu đúng"
                description="Người học sẽ sắp xếp các từ để tạo thành câu này."
                required
                rows={3}
            />
            <div className="grid gap-gutter-xs">
                <p className="text-label-md text-on-surface">Xem trước các từ</p>
                <div
                    aria-label="Xem trước các từ bị xáo trộn"
                    className="flex flex-wrap gap-gutter-xs"
                >
                    {previewWords.length ? (
                        previewWords.map((word, index) => (
                            <span
                                key={`${index}-${word}`}
                                className="rounded-default bg-secondary-container px-gutter-sm py-gutter-xs text-on-secondary-container"
                            >
                                {word}
                            </span>
                        ))
                    ) : (
                        <span className="text-body-sm text-on-surface-variant">
                            Nhập câu đúng để xem các từ
                        </span>
                    )}
                </div>
            </div>
            <fieldset className="grid gap-gutter-sm">
                <legend className="text-label-md text-on-surface">
                    Từ gây nhiễu (tùy chọn)
                </legend>
                {distractors.map((_, index) => {
                    const name = `distractors.${index}` as const;
                    return (
                        <div
                            key={`distractor-${index}`}
                            className="grid items-end gap-gutter-sm sm:grid-cols-[minmax(0,1fr)_auto]"
                        >
                            <InputField
                                {...register(name)}
                                label={`Từ gây nhiễu ${index + 1}`}
                                error={getFieldState(name).error?.message}
                            />
                            <Button
                                type="button"
                                variant="transparent"
                                aria-label={`Xóa từ gây nhiễu ${index + 1}`}
                                onClick={() =>
                                    setValue(
                                        "distractors",
                                        distractors.filter(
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
                        setValue("distractors", [...distractors, ""], {
                            shouldDirty: true,
                            shouldValidate: true,
                        })
                    }
                    className="justify-self-start"
                >
                    Thêm từ gây nhiễu
                </Button>
            </fieldset>
        </div>
    );
}
