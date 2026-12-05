import { normalizeText } from "../../lib/normalizeText";
import type { WordOrderQuestion } from "../../types";

export function summarizeWordOrder(question: WordOrderQuestion): string {
    return (
        normalizeText(question.prompt, true) ||
        normalizeText(question.sentence, true) ||
        "Chưa có đề bài"
    );
}
