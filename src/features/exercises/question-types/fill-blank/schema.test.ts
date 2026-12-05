import { fillBlankSchema } from "./schema";

const validQuestion = {
    id: "blank-1",
    type: "fill-blank" as const,
    prompt: "I ___ learning ___",
    points: 2,
    hints: [],
    blanks: [
        { id: "blank-a", answers: ["am"] },
        { id: "blank-b", answers: ["English", "english"] },
    ],
};

describe("fillBlankSchema", () => {
    it("chấp nhận số đáp án khớp với số chỗ trống", async () => {
        await expect(fillBlankSchema.isValid(validQuestion)).resolves.toBe(true);
    });

    it("chấp nhận placeholder tùy chọn tối đa 30 ký tự", async () => {
        await expect(
            fillBlankSchema.isValid({
                ...validQuestion,
                blanks: [
                    { ...validQuestion.blanks[0], placeholder: "Điền từ vào đây" },
                    validQuestion.blanks[1],
                ],
            }),
        ).resolves.toBe(true);
        await expect(
            fillBlankSchema.isValid({
                ...validQuestion,
                blanks: [
                    { ...validQuestion.blanks[0], placeholder: "a".repeat(31) },
                    validQuestion.blanks[1],
                ],
            }),
        ).resolves.toBe(false);
    });

    it("từ chối khi đề không có dấu chỗ trống", async () => {
        await expect(
            fillBlankSchema.isValid({
                ...validQuestion,
                prompt: "I am learning English",
            }),
        ).resolves.toBe(false);
    });

    it("từ chối đáp án trống hoặc thiếu câu trả lời cho một chỗ trống", async () => {
        await expect(
            fillBlankSchema.isValid({
                ...validQuestion,
                blanks: [
                    { id: "blank-a", answers: [""] },
                    { id: "blank-b", answers: [] },
                ],
            }),
        ).resolves.toBe(false);
    });
});
