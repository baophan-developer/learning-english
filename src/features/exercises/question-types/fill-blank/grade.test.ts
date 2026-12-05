import { gradeFillBlank } from "./grade";
import type { FillBlankQuestion } from "../../types";

const question: FillBlankQuestion = {
    id: "blank-1",
    type: "fill-blank",
    prompt: "I ___ learning ___",
    points: 2,
    hints: [],
    blanks: [
        { id: "blank-a", answers: ["am"] },
        { id: "blank-b", answers: ["English"] },
    ],
};

describe("gradeFillBlank", () => {
    it("so sánh câu trả lời đã chuẩn hóa và tính điểm một phần", () => {
        expect(gradeFillBlank(question, [" AM ", "wrong"])).toMatchObject({
            status: "partial",
            score: 1,
        });
    });

    it("chấp nhận đáp án thay thế không phân biệt hoa thường", () => {
        const withAlternative = {
            ...question,
            blanks: [{ id: "blank-a", answers: ["am", "be"] }, question.blanks[1]],
        };
        expect(gradeFillBlank(withAlternative, [" BE ", "English"])).toMatchObject({
            status: "correct",
            score: 2,
        });
    });

    it("không cộng điểm khi không có câu trả lời", () => {
        expect(gradeFillBlank(question, undefined)).toMatchObject({
            status: "incorrect",
            score: 0,
        });
    });

    it("chấm đáp án theo mã chỗ trống và chấp nhận dữ liệu cũ dạng mảng", () => {
        expect(
            gradeFillBlank(question, {
                "blank-a": "AM",
                "blank-b": "english",
            }),
        ).toMatchObject({ status: "correct", score: 2 });
        expect(gradeFillBlank(question, ["am", "English"])).toMatchObject({
            status: "correct",
            score: 2,
        });
    });
});
