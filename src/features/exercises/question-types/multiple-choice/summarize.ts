import { normalizeText } from "../../lib/normalizeText";
import type { MultipleChoiceQuestion } from "../../types";

export function summarizeMultipleChoice(question: MultipleChoiceQuestion): string {
    return normalizeText(question.prompt, true) || "Chưa có đề bài";
}
