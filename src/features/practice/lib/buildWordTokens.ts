import {
    getQuestionPlayerOptions,
    normalizeText,
    type WordOrderQuestion,
} from "@/features/exercises";
import type { WordToken } from "../types";
import { seededShuffle } from "./seededShuffle";

export function buildWordTokens(question: WordOrderQuestion, seed: number): WordToken[] {
    return getQuestionPlayerOptions(question, seed, seededShuffle).wordOptions ?? [];
}

export function isWordOrderCorrect(
    tokens: readonly WordToken[],
    selectedIds: readonly string[],
    sentence: string,
): boolean {
    const submitted = selectedIds
        .map((id) => tokens.find((token) => token.id === id)?.text ?? "")
        .join(" ");
    return normalizeText(submitted) === normalizeText(sentence);
}
