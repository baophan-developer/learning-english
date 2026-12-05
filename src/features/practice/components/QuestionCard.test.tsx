import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { EssayQuestion, MultipleChoiceQuestion } from "@/features/exercises";
import type { Template } from "@/features/templates";
import { storage } from "@/shared/lib/storage";
import type { UnsupportedQuestion } from "../types";
import { usePracticeStore } from "../store/usePracticeStore";
import { QuestionCard } from "./QuestionCard";

const question: MultipleChoiceQuestion = {
    id: "question-1",
    type: "multiple-choice",
    prompt: "Chọn câu trả lời đúng",
    points: 1,
    hints: [{ id: "hint-1", kind: "vocabulary", content: "Gợi ý từ vựng" }],
    options: [
        { id: "correct", text: "Đúng", correct: true },
        { id: "wrong", text: "Sai", correct: false },
    ],
};

const template: Template = {
    id: "question-card-template",
    title: "Bài học",
    description: "",
    status: "published",
    knowledge: "",
    questions: [question],
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:00:00.000Z",
};

const essayQuestion: EssayQuestion = {
    id: "essay-question",
    type: "essay",
    prompt: "Hãy giới thiệu bản thân",
    points: 2,
    hints: [],
    sampleAnswer: "Tôi là học sinh.",
};

const essayTemplate: Template = {
    ...template,
    id: "essay-template",
    questions: [essayQuestion],
};

describe("QuestionCard", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-practice");
        act(() => {
            usePracticeStore.setState({
                sessions: {},
                storageError: false,
                resetNoticeTemplateId: null,
            });
            usePracticeStore.getState().startSession(template, new Date(), 7);
        });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-practice");
    });

    function renderCard() {
        return render(
            <ol>
                <QuestionCard
                    question={question}
                    number={1}
                    templateId={template.id}
                    shuffleSeed={7}
                    onRegisterFlush={() => undefined}
                />
            </ol>,
        );
    }

    it("không kiểm tra câu chưa trả lời và thông báo yêu cầu", async () => {
        const user = userEvent.setup();
        renderCard();

        await user.click(screen.getByRole("button", { name: "Kiểm tra" }));

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Hãy trả lời trước khi kiểm tra.",
        );
        expect(usePracticeStore.getState().sessions[template.id]?.checkedIds).toEqual([]);
    });

    it("kiểm tra, khóa rồi làm lại câu và bật tắt gợi ý từ vựng", async () => {
        const user = userEvent.setup();
        renderCard();

        const hintButton = screen.getByRole("button", {
            name: "Xem gợi ý từ vựng",
        });
        await user.click(hintButton);
        expect(hintButton).toHaveAttribute("aria-expanded", "true");
        expect(screen.getByText("Gợi ý từ vựng")).toBeInTheDocument();

        await user.click(screen.getByRole("checkbox", { name: "Đúng" }));
        await user.click(screen.getByRole("button", { name: "Kiểm tra" }));

        expect(screen.getByRole("status")).toHaveTextContent("Chính xác");
        expect(screen.getByRole("checkbox", { name: /^Đúng/u })).toBeDisabled();
        expect(usePracticeStore.getState().sessions[template.id]?.checkedIds).toContain(
            question.id,
        );

        await user.click(screen.getByRole("button", { name: "Làm lại câu này" }));
        expect(
            usePracticeStore.getState().sessions[template.id]?.answers[question.id],
        ).toBeUndefined();
        expect(
            usePracticeStore.getState().sessions[template.id]?.checkedIds,
        ).not.toContain(question.id);
        expect(screen.getByRole("checkbox", { name: /^Đúng/u })).toBeEnabled();
    });

    it("lưu bản nháp tự luận khi rời ô và cho phép tự đánh giá", async () => {
        const user = userEvent.setup();
        act(() => {
            usePracticeStore.getState().startSession(essayTemplate, new Date(), 7);
        });
        render(
            <ol>
                <QuestionCard
                    question={essayQuestion}
                    number={1}
                    templateId={essayTemplate.id}
                    shuffleSeed={7}
                    onRegisterFlush={() => undefined}
                />
            </ol>,
        );

        const answerField = screen.getByRole("textbox", {
            name: "Câu trả lời của bạn",
        });
        await user.type(answerField, "Tôi tên An.");
        await user.click(screen.getByRole("button", { name: "Kiểm tra" }));
        expect(
            usePracticeStore.getState().sessions[essayTemplate.id]?.answers[
                essayQuestion.id
            ],
        ).toBe("Tôi tên An.");
        expect(screen.getByText("Hãy so sánh với đáp án mẫu")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Đạt" }));
        expect(
            usePracticeStore.getState().sessions[essayTemplate.id]?.selfAssessments[
                essayQuestion.id
            ],
        ).toBe("pass");
        expect(answerField).toBeDisabled();
    });

    it("hiển thị câu hỏi có dạng chưa được hỗ trợ thay vì làm hỏng màn hình", () => {
        const unsupported: UnsupportedQuestion = {
            id: "unsupported-1",
            type: "legacy-question",
        };
        render(
            <ol>
                <QuestionCard
                    question={unsupported}
                    number={1}
                    templateId={template.id}
                    shuffleSeed={7}
                    onRegisterFlush={() => undefined}
                />
            </ol>,
        );

        expect(
            screen.getByText("Dạng câu hỏi này chưa được hỗ trợ."),
        ).toBeInTheDocument();
    });
});
