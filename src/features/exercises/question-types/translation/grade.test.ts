import { gradeTranslation } from "./grade";
import type { TranslationQuestion } from "../../types";

const question: TranslationQuestion = {
    id: "translation-1",
    type: "translation",
    prompt: "Good morning",
    points: 2,
    hints: [],
    direction: "en-vi",
    references: ["Chào buổi sáng", "Buổi sáng tốt lành"],
};

describe("gradeTranslation", () => {
    it("trả bản dịch mẫu để người học tự đối chiếu", () => {
        expect(gradeTranslation(question)).toEqual({
            status: "self-check",
            score: 0,
            maxScore: 2,
            correctAnswer: ["Chào buổi sáng", "Buổi sáng tốt lành"],
        });
    });
});
