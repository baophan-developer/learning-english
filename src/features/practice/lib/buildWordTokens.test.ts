import type { WordOrderQuestion } from "@/features/exercises";
import { buildWordTokens, isWordOrderCorrect } from "./buildWordTokens";

const question: WordOrderQuestion = {
    id: "word-order-1",
    type: "word-order",
    prompt: "Arrange the words",
    sentence: "I really really like tea.",
    distractors: ["coffee"],
    points: 2,
    hints: [],
};

describe("buildWordTokens", () => {
    it("creates stable unique token ids for repeated words and distractors", () => {
        const tokens = buildWordTokens(question, 42);

        expect(tokens).toEqual(buildWordTokens(question, 42));
        expect(new Set(tokens.map((token) => token.id)).size).toBe(tokens.length);
        expect(tokens.map((token) => token.text).sort()).toEqual(
            ["I", "really", "really", "like", "tea.", "coffee"].sort(),
        );
        expect(
            isWordOrderCorrect(tokens, ["w0", "w1", "w2", "w3", "w4"], question.sentence),
        ).toBe(true);
    });
});
