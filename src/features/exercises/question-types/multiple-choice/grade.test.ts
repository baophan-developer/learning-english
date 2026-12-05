import { gradeMultipleChoice } from "./grade";
import type { MultipleChoiceQuestion } from "../../types";

const question: MultipleChoiceQuestion = {
    id: "question-1",
    type: "multiple-choice",
    prompt: "Chọn đáp án đúng",
    points: 3,
    hints: [],
    options: [
        { id: "one", text: "Một", correct: true },
        { id: "two", text: "Hai", correct: true },
        { id: "three", text: "Ba", correct: false },
    ],
};

describe("gradeMultipleChoice", () => {
    it("chấm đúng và chấm một phần theo công thức trừ lựa chọn sai", () => {
        expect(gradeMultipleChoice(question, ["one", "two"])).toMatchObject({
            status: "correct",
            score: 3,
            maxScore: 3,
        });
        expect(gradeMultipleChoice(question, ["one"])).toMatchObject({
            status: "partial",
            score: 1.5,
        });
        expect(gradeMultipleChoice(question, ["one", "three"])).toMatchObject({
            status: "incorrect",
            score: 0,
        });
    });

    it("không cho điểm khi không có lựa chọn đúng nào được chọn", () => {
        expect(gradeMultipleChoice(question, undefined)).toMatchObject({
            status: "incorrect",
            score: 0,
            correctAnswer: ["Một", "Hai"],
        });
    });
});
