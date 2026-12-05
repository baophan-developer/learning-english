import { wordOrderSchema } from "./schema";

const validQuestion = {
    id: "order-1",
    type: "word-order" as const,
    prompt: "Sắp xếp thành câu",
    points: 2,
    hints: [],
    sentence: "I study English",
    distractors: ["today"],
};

describe("wordOrderSchema", () => {
    it("chấp nhận câu đúng có ít nhất hai từ", async () => {
        await expect(wordOrderSchema.isValid(validQuestion)).resolves.toBe(true);
    });

    it("từ chối câu đúng chỉ có một từ", async () => {
        await expect(
            wordOrderSchema.isValid({ ...validQuestion, sentence: "Hello" }),
        ).resolves.toBe(false);
    });

    it("từ chối từ gây nhiễu rỗng", async () => {
        await expect(
            wordOrderSchema.isValid({
                ...validQuestion,
                distractors: [""],
            }),
        ).resolves.toBe(false);
    });
});
