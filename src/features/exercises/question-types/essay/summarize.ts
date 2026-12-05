import { normalizeText } from "../../lib/normalizeText";
import type { EssayQuestion } from "../../types";

export function summarizeEssay(question: EssayQuestion): string {
    return normalizeText(question.prompt, true) || "Chưa có đề bài";
}
