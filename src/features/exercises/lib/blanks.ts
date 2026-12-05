import type { BlankAnswer } from "../types";

export const BLANK_TOKEN = "___";

export function countBlanks(prompt: string): number {
    return prompt.match(/___/gu)?.length ?? 0;
}

export function synchronizeBlankAnswers(
    prompt: string,
    current: readonly BlankAnswer[],
    createBlank: (index: number) => BlankAnswer,
): BlankAnswer[] {
    const count = countBlanks(prompt);
    return Array.from({ length: count }, (_, index) => {
        const existing = current[index];
        return existing
            ? { ...existing, answers: [...existing.answers] }
            : createBlank(index);
    });
}

export function previewBlanks(prompt: string): string {
    return prompt.replace(/___/gu, "[___]");
}
