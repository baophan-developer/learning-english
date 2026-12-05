import { questionSchema } from "./questionSchema";

const additionalQuestions = [
    {
        id: "matching-1",
        type: "matching",
        prompt: "Nối các cặp",
        points: 2,
        hints: [],
        pairs: [
            { id: "pair-1", left: "Mèo", right: "Cat" },
            { id: "pair-2", left: "Chó", right: "Dog" },
        ],
    },
    {
        id: "blank-1",
        type: "fill-blank",
        prompt: "I ___ ready",
        points: 2,
        hints: [],
        blanks: [{ id: "blank-a", answers: ["am"] }],
    },
    {
        id: "order-1",
        type: "word-order",
        prompt: "Sắp xếp thành câu",
        points: 2,
        hints: [],
        sentence: "I study English",
        distractors: [],
    },
    {
        id: "essay-1",
        type: "essay",
        prompt: "Hãy giới thiệu bản thân",
        points: 2,
        hints: [],
        sampleAnswer: "Tôi là học sinh.",
    },
    {
        id: "translation-1",
        type: "translation",
        prompt: "Good morning",
        points: 2,
        hints: [],
        direction: "en-vi",
        references: ["Chào buổi sáng"],
    },
];

describe("questionSchema", () => {
    it.each(additionalQuestions)("chọn schema theo type $type", async (question) => {
        await expect(questionSchema.isValid(question)).resolves.toBe(true);
    });

    it("từ chối type không được đăng ký", async () => {
        await expect(
            questionSchema.isValid({
                id: "unsupported",
                type: "unsupported",
            }),
        ).resolves.toBe(false);
    });
});
