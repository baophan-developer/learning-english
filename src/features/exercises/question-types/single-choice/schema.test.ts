import { singleChoiceSchema } from "./schema";
import type { SingleChoiceQuestion } from "../../types";

const validQuestion: SingleChoiceQuestion = {
    id: "question-1",
    type: "single-choice",
    prompt: "Chọn đáp án đúng",
    points: 2,
    hints: [],
    options: [
        { id: "option-1", text: "Đáp án A" },
        { id: "option-2", text: "Đáp án B" },
    ],
    correctOptionId: "option-1",
};

describe("singleChoiceSchema", () => {
    it("chấp nhận câu hỏi có đúng một lựa chọn được chọn", async () => {
        await expect(singleChoiceSchema.validate(validQuestion)).resolves.toEqual(
            validQuestion,
        );
    });

    it("yêu cầu đề bài và một đáp án đúng có trong lựa chọn", async () => {
        await expect(
            singleChoiceSchema.validate({ ...validQuestion, prompt: "" }),
        ).rejects.toMatchObject({ message: "Vui lòng nhập đề bài" });
        await expect(
            singleChoiceSchema.validate({
                ...validQuestion,
                correctOptionId: "missing",
            }),
        ).rejects.toMatchObject({
            message: "Chọn một đáp án đúng có trong danh sách",
        });
    });
});
