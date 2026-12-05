import { QUESTION_TYPES } from "./constants";
import {
    createEmptyQuestion,
    getQuestionTypeLabel,
    isAnswered,
    isActiveQuestionType,
    isQuestionSupported,
    questionTypeList,
} from "./registry";
import type { TranslationQuestion } from "./types";

describe("question registry", () => {
    it("registers all seven supported question types in display order", () => {
        expect(questionTypeList.map(({ type }) => type)).toEqual(QUESTION_TYPES);
        expect(questionTypeList).toHaveLength(7);
    });

    it("creates an initial model and editor/player definition for every type", () => {
        for (const type of QUESTION_TYPES) {
            const definition = questionTypeList.find((item) => item.type === type);
            expect(isActiveQuestionType(type)).toBe(true);
            expect(createEmptyQuestion(type).type).toBe(type);
            expect(definition?.Editor).toBeDefined();
            expect(definition?.Player).toBeDefined();
            expect(definition?.schema).toBeDefined();
            expect(definition?.grade).toBeDefined();
            expect(definition?.summarize).toBeDefined();
        }
        expect(isActiveQuestionType("unsupported")).toBe(false);
    });

    it("shows a direction-aware label for translation questions", () => {
        const question: TranslationQuestion = {
            id: "translation-1",
            type: "translation",
            prompt: "Good morning",
            points: 2,
            hints: [],
            direction: "en-vi",
            references: ["Chào buổi sáng"],
        };
        expect(getQuestionTypeLabel(question)).toBe("Dịch Anh - Việt");
        expect(getQuestionTypeLabel({ ...question, direction: "vi-en" })).toBe(
            "Dịch Việt - Anh",
        );
    });

    it("recognizes answered values and describes a correct answer", () => {
        const question = {
            ...createEmptyQuestion("single-choice"),
            prompt: "Choose",
            options: [
                { id: "option-1", text: "One" },
                { id: "option-2", text: "Two" },
            ],
            correctOptionId: "option-1",
        };
        expect(isAnswered(question, null)).toBe(false);
        expect(isAnswered(question, " ")).toBe(false);
        expect(isAnswered(question, "option-1")).toBe(true);
        expect(questionTypeList[1].describeCorrectAnswer(question)).toEqual(["One"]);
        expect(isQuestionSupported(question)).toBe(true);
        expect(isQuestionSupported({ type: "unknown" })).toBe(false);
    });
});
