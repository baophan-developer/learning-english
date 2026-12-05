import { matchingSchema } from "./schema";

const validQuestion = {
    id: "matching-1",
    type: "matching" as const,
    prompt: "Nối cặp phù hợp",
    points: 2,
    hints: [],
    pairs: [
        { id: "pair-1", left: "Mèo", right: "Cat" },
        { id: "pair-2", left: "Chó", right: "Dog" },
    ],
};

describe("matchingSchema", () => {
    it("chấp nhận câu hỏi có ít nhất hai cặp hợp lệ", async () => {
        await expect(matchingSchema.isValid(validQuestion)).resolves.toBe(true);
    });

    it("từ chối cặp bị thiếu một vế", async () => {
        await expect(
            matchingSchema.isValid({
                ...validQuestion,
                pairs: [{ id: "pair-1", left: "", right: "Cat" }],
            }),
        ).resolves.toBe(false);
    });

    it("từ chối nội dung trùng ở cùng một vế", async () => {
        await expect(
            matchingSchema.isValid({
                ...validQuestion,
                pairs: [
                    { id: "pair-1", left: "Cat", right: "Mèo" },
                    { id: "pair-2", left: " cat ", right: "Chó" },
                ],
            }),
        ).resolves.toBe(false);
    });
});
