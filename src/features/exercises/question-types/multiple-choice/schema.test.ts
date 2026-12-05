import { multipleChoiceSchema } from "./schema";
import type { MultipleChoiceQuestion } from "../../types";

const validQuestion: MultipleChoiceQuestion = {
    id: "question-1",
    type: "multiple-choice",
    prompt: "Chọn các từ đúng",
    points: 2,
    hints: [],
    options: [
        { id: "option-1", text: "Đáp án A", correct: true },
        { id: "option-2", text: "Đáp án B", correct: false },
    ],
};

describe("multipleChoiceSchema", () => {
    it("chấp nhận câu hỏi có đề bài, điểm, lựa chọn và đáp án đúng", async () => {
        await expect(multipleChoiceSchema.validate(validQuestion)).resolves.toEqual(
            validQuestion,
        );
    });

    it("báo lỗi tiếng Việt khi thiếu đề bài, lựa chọn hoặc đáp án đúng", async () => {
        await expect(
            multipleChoiceSchema.validate({ ...validQuestion, prompt: " " }),
        ).rejects.toMatchObject({ message: "Vui lòng nhập đề bài" });
        await expect(
            multipleChoiceSchema.validate({
                ...validQuestion,
                options: [{ id: "only", text: "Một", correct: true }],
            }),
        ).rejects.toMatchObject({
            message: expect.stringContaining("Cần ít nhất 2 phương án"),
        });
        await expect(
            multipleChoiceSchema.validate({
                ...validQuestion,
                options: validQuestion.options.map((option) => ({
                    ...option,
                    correct: false,
                })),
            }),
        ).rejects.toMatchObject({
            message: "Chọn ít nhất một đáp án đúng",
        });
    });

    it("không chấp nhận phương án trùng sau chuẩn hóa Unicode", async () => {
        await expect(
            multipleChoiceSchema.validate({
                ...validQuestion,
                options: [
                    { id: "one", text: "CÂU trả lời", correct: true },
                    { id: "two", text: "ca\u0302u   trả lời", correct: false },
                ],
            }),
        ).rejects.toMatchObject({
            message: "Các phương án không được trùng nhau",
        });
    });

    it("báo lỗi hợp lệ khi phương án thiếu nội dung mà không ném lỗi runtime", async () => {
        await expect(
            multipleChoiceSchema.validate({
                ...validQuestion,
                options: [
                    { id: "one", text: undefined, correct: true },
                    { id: "two", text: "Đáp án B", correct: false },
                ],
            }),
        ).rejects.toMatchObject({
            message: "Vui lòng nhập phương án",
        });
    });
});
