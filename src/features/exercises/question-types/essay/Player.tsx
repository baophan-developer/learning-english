import { useMemo } from "react";
import { Textarea } from "@/shared/components/ui";
import { countWords } from "@/shared/lib/countWords";
import { ESSAY_MAX_WORDS } from "../../constants";
import { QuestionPrompt } from "../../components/QuestionPrompt";
import type { EssayQuestion, QuestionPlayerProps } from "../../types";

export function EssayPlayer({
    disabled = false,
    onChange,
    onBlur,
    question,
    value,
}: QuestionPlayerProps<EssayQuestion>) {
    const answer = typeof value === "string" ? value : "";
    const wordCount = useMemo(() => countWords(answer), [answer]);
    const isOverLimit = wordCount > ESSAY_MAX_WORDS;
    return (
        <div className="grid gap-gutter-sm">
            <QuestionPrompt prompt={question.prompt} />
            <Textarea
                label="Câu trả lời của bạn"
                placeholder="Nhập câu trả lời của bạn…"
                value={answer}
                disabled={disabled}
                rows={4}
                onBlur={onBlur}
                onChange={(event) => onChange(event.currentTarget.value)}
            />
            <p
                aria-live="polite"
                className={`text-right text-body-sm ${isOverLimit ? "text-error" : "text-on-surface-variant"}`}
            >
                {wordCount} / {ESSAY_MAX_WORDS} từ
                {isOverLimit && " · vượt quá"}
            </p>
        </div>
    );
}
