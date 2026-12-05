import { gradeWordOrder } from "./grade";
import { shuffleWords } from "./shuffleWords";
import type { WordOrderQuestion } from "../../types";

const question: WordOrderQuestion = {
    id: "order-1",
    type: "word-order",
    prompt: "Sắp xếp thành câu",
    points: 2,
    hints: [],
    sentence: "I study English",
    distractors: [],
};

describe("gradeWordOrder", () => {
    it("chấp nhận câu trả lời đúng sau khi chuẩn hóa khoảng trắng", () => {
        expect(gradeWordOrder(question, ["I", "study", "English"])).toMatchObject({
            status: "correct",
            score: 2,
        });
    });

    it("chỉ cộng điểm khi toàn bộ câu đúng", () => {
        expect(gradeWordOrder(question, ["I", "English", "study"])).toMatchObject({
            status: "incorrect",
            score: 0,
            correctAnswer: "I study English",
        });
    });

    it("xáo trộn xác định và giữ nguyên toàn bộ từ", () => {
        const original = ["I", "study", "English", "today"];
        const shuffled = shuffleWords(original, "order-1");
        expect(shuffled).toEqual(shuffleWords(original, "order-1"));
        expect([...shuffled].sort()).toEqual([...original].sort());
    });
});
