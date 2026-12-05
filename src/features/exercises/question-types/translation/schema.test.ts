import { translationSchema } from "./schema";

const validQuestion = {
    id: "translation-1",
    type: "translation" as const,
    prompt: "Good morning",
    points: 2,
    hints: [],
    direction: "en-vi" as const,
    references: ["Chào buổi sáng"],
};

describe("translationSchema", () => {
    it("chấp nhận câu gốc với chiều dịch và bản dịch mẫu", async () => {
        await expect(translationSchema.isValid(validQuestion)).resolves.toBe(true);
    });

    it("từ chối khi thiếu bản dịch mẫu", async () => {
        await expect(
            translationSchema.isValid({ ...validQuestion, references: [] }),
        ).resolves.toBe(false);
    });

    it("từ chối chiều dịch không được hỗ trợ", async () => {
        await expect(
            translationSchema.isValid({
                ...validQuestion,
                direction: "fr-en",
            }),
        ).resolves.toBe(false);
    });
});
