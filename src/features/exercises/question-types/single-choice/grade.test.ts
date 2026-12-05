import { gradeSingleChoice } from "./grade";
import type { SingleChoiceQuestion } from "../../types";

const question: SingleChoiceQuestion = {
    id: "question-1",
    type: "single-choice",
    prompt: "Chọn một đáp án",
    points: 2.5,
    hints: [],
    options: [
        { id: "one", text: "Một" },
        { id: "two", text: "Hai" },
    ],
    correctOptionId: "two",
};

describe("gradeSingleChoice", () => {
    it("chỉ cho điểm khi chọn đúng phương án", () => {
        expect(gradeSingleChoice(question, "two")).toMatchObject({
            status: "correct",
            score: 2.5,
            correctAnswer: "Hai",
        });
        expect(gradeSingleChoice(question, "one")).toMatchObject({
            status: "incorrect",
            score: 0,
        });
        expect(gradeSingleChoice(question, undefined).score).toBe(0);
    });
});
