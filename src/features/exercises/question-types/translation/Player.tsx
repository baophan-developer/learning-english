import { InputField } from "@/shared/components/ui";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import type { QuestionPlayerProps, TranslationQuestion } from "../../types";

export function TranslationPlayer({
    disabled = false,
    onChange,
    onBlur,
    question,
    value,
}: QuestionPlayerProps<TranslationQuestion>) {
    const sourceLanguage = question.direction === "en-vi" ? "tiếng Anh" : "tiếng Việt";
    const targetLanguage = question.direction === "en-vi" ? "tiếng Việt" : "tiếng Anh";

    return (
        <div className="grid gap-gutter-md">
            <div className="grid gap-gutter-sm rounded-md bg-surface-container-low p-gutter-md">
                <p className="text-label-md text-on-surface-variant">
                    Câu tiếng {sourceLanguage} cần dịch
                </p>
                <p className="text-title-md text-on-surface">“{question.prompt}”</p>
            </div>
            <QuestionPrompt prompt={`Dịch câu trên sang ${targetLanguage}.`} />
            <InputField
                label={`Bản dịch ${targetLanguage}`}
                placeholder={`Nhập ${targetLanguage}…`}
                value={typeof value === "string" ? value : ""}
                disabled={disabled}
                onBlur={onBlur}
                onChange={(event) => onChange(event.currentTarget.value)}
            />
        </div>
    );
}
