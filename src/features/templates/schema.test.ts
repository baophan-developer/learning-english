import { templateSchema } from "./schema";
import type { TemplateFormValues } from "./types";

const validValues: TemplateFormValues = {
    title: "Bài học mẫu",
    description: "",
    status: "published",
    knowledge: "<p>Kiến thức</p>",
    questions: [
        {
            id: "question-1",
            type: "single-choice",
            prompt: "Chọn đáp án",
            points: 2,
            hints: [],
            options: [
                { id: "one", text: "Một" },
                { id: "two", text: "Hai" },
            ],
            correctOptionId: "one",
        },
    ],
};

describe("templateSchema", () => {
    it("chấp nhận tiêu đề và ít nhất một câu hỏi hợp lệ", async () => {
        await expect(templateSchema.validate(validValues)).resolves.toEqual(validValues);
    });

    it("yêu cầu tiêu đề dài 1–120 ký tự", async () => {
        await expect(
            templateSchema.validate({ ...validValues, title: " " }),
        ).rejects.toMatchObject({ message: "Vui lòng nhập tên bài học" });
        await expect(
            templateSchema.validate({ ...validValues, title: "x".repeat(121) }),
        ).rejects.toMatchObject({
            message: "Tên bài học không được vượt quá 120 ký tự",
        });
        await expect(
            templateSchema.validate({
                ...validValues,
                status: "draft",
                questions: [],
            }),
        ).resolves.toMatchObject({ status: "draft", questions: [] });
    });

    it("giới hạn dữ liệu import và yêu cầu câu hỏi cho template đã xuất bản", async () => {
        await expect(
            templateSchema.validate({ ...validValues, questions: [] }),
        ).rejects.toMatchObject({
            message: "Template đã xuất bản cần ít nhất 1 câu hỏi",
        });
        await expect(
            templateSchema.validate({
                ...validValues,
                status: "draft",
                questions: Array.from({ length: 501 }, () => validValues.questions[0]),
            }),
        ).rejects.toMatchObject({
            message: "Template không được vượt quá 500 câu hỏi",
        });
        await expect(
            templateSchema.validate({ ...validValues, knowledge: "x".repeat(500_001) }),
        ).rejects.toMatchObject({
            message: "Kiến thức không được vượt quá 500.000 ký tự",
        });
    });
});
