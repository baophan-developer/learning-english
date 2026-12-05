import { previewBlanks } from "../../lib/blanks";
import { normalizeText } from "../../lib/normalizeText";
import type { FillBlankQuestion } from "../../types";

export function summarizeFillBlank(question: FillBlankQuestion): string {
    return previewBlanks(normalizeText(question.prompt, true)) || "Chưa có đề bài";
}
