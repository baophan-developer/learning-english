import { normalizeText } from "../../lib/normalizeText";
import type { TranslationQuestion } from "../../types";

export function summarizeTranslation(question: TranslationQuestion): string {
    const source = normalizeText(question.prompt, true) || "Chưa có câu cần dịch";
    const direction = question.direction === "en-vi" ? "Anh - Việt" : "Việt - Anh";
    return `${direction}: ${source}`;
}
