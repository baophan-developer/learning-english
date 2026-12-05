import { normalizeText } from "../../lib/normalizeText";
import type { MatchingQuestion } from "../../types";

export function summarizeMatching(question: MatchingQuestion): string {
    return (
        normalizeText(question.prompt, true) ||
        question.pairs.map((pair) => `${pair.left} ↔ ${pair.right}`).join("; ") ||
        "Chưa có đề bài"
    );
}
