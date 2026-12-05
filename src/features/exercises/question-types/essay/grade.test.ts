import { gradeEssay } from "./grade";
import type { EssayQuestion } from "../../types";

const question: EssayQuestion = {
    id: "essay-1",
    type: "essay",
    prompt: "Hãy giới thiệu bản thân",
    points: 2,
    hints: [],
    sampleAnswer: "Tôi là học sinh.",
};

describe("gradeEssay", () => {
    it("luôn yêu cầu người học tự đối chiếu, không tự chấm điểm", () => {
        expect(gradeEssay(question)).toEqual({
            status: "self-check",
            score: 0,
            maxScore: 2,
            correctAnswer: "Tôi là học sinh.",
        });
    });
});
