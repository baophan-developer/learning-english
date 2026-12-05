import { normalizeText } from "../../lib/normalizeText";
import type { SingleChoiceQuestion } from "../../types";

export function summarizeSingleChoice(question: SingleChoiceQuestion): string {
    return normalizeText(question.prompt, true) || "Chưa có đề bài";
}
