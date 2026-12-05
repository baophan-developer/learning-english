import { essaySchema } from "./schema";

const validQuestion = {
    id: "essay-1",
    type: "essay" as const,
    prompt: "Hãy giới thiệu bản thân",
    points: 2,
    hints: [],
    sampleAnswer: "Tôi là học sinh.",
};

describe("essaySchema", () => {
    it("chấp nhận câu hỏi có đáp án mẫu", async () => {
        await expect(essaySchema.isValid(validQuestion)).resolves.toBe(true);
    });

    it("từ chối đáp án mẫu trống", async () => {
        await expect(
            essaySchema.isValid({ ...validQuestion, sampleAnswer: "   " }),
        ).resolves.toBe(false);
    });
});
