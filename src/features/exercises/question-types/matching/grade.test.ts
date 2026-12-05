import { gradeMatching } from "./grade";
import type { MatchingQuestion } from "../../types";

const question: MatchingQuestion = {
    id: "matching-1",
    type: "matching",
    prompt: "Nối từ",
    points: 2,
    hints: [],
    pairs: [
        { id: "pair-1", left: "Mèo", right: "Cat" },
        { id: "pair-2", left: "Chó", right: "Dog" },
    ],
};

describe("gradeMatching", () => {
    it("cộng điểm theo tỷ lệ cặp nối chính xác", () => {
        expect(gradeMatching(question, { "pair-1": "pair-1" })).toMatchObject({
            status: "partial",
            score: 1,
            maxScore: 2,
        });
    });

    it("chỉ trả điểm tối đa khi nối đúng tất cả cặp", () => {
        expect(
            gradeMatching(question, {
                "pair-1": "pair-1",
                "pair-2": "pair-2",
            }),
        ).toMatchObject({ status: "correct", score: 2 });
    });

    it("không cộng điểm khi không có câu trả lời", () => {
        expect(gradeMatching(question, undefined)).toMatchObject({
            status: "incorrect",
            score: 0,
        });
    });
});
