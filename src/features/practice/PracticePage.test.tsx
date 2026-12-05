import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAppRoutes } from "@/app/router/appRoutes";
import { ROUTES } from "@/app/router/routes";
import type { MultipleChoiceQuestion } from "@/features/exercises";
import { useTemplateStore, type Template } from "@/features/templates";
import { renderWithProviders } from "@/test/renderWithProviders";
import { storage } from "@/shared/lib/storage";
import { usePracticeStore } from "./store/usePracticeStore";

const questions: MultipleChoiceQuestion[] = [
    {
        id: "question-1",
        type: "multiple-choice",
        prompt: "Câu hỏi thứ nhất",
        points: 1,
        hints: [],
        options: [
            { id: "q1-right", text: "Đáp án đúng", correct: true },
            { id: "q1-wrong", text: "Đáp án sai", correct: false },
        ],
    },
    {
        id: "question-2",
        type: "multiple-choice",
        prompt: "Câu hỏi thứ hai",
        points: 1,
        hints: [],
        options: [
            { id: "q2-right", text: "Lựa chọn đúng", correct: true },
            { id: "q2-wrong", text: "Lựa chọn sai", correct: false },
        ],
    },
];

const template: Template = {
    id: "practice-page-test",
    title: "Thì hiện tại",
    description: "",
    status: "published",
    knowledge: "<p>Kiến thức trọng tâm</p>",
    questions,
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:00:00.000Z",
};

describe("PracticePage", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-practice");
        act(() => {
            useTemplateStore.setState({ templates: [template] });
            usePracticeStore.setState({
                sessions: {},
                storageError: false,
                resetNoticeTemplateId: null,
            });
        });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-practice");
        act(() => {
            useTemplateStore.setState({ templates: [] });
            usePracticeStore.setState({
                sessions: {},
                storageError: false,
                resetNoticeTemplateId: null,
            });
        });
    });

    it("kiểm tra câu, xác nhận nộp câu trống, xem kết quả và làm lại", async () => {
        const user = userEvent.setup();
        const { unmount } = renderWithProviders(createAppRoutes(), [
            ROUTES.practice(template.id),
        ]);
        expect(
            await screen.findByRole("heading", {
                name: "Thực hành: Thì hiện tại",
            }),
        ).toBeInTheDocument();

        await user.click(screen.getByRole("checkbox", { name: "Đáp án đúng" }));
        await user.click(screen.getAllByRole("button", { name: "Kiểm tra" })[0]);
        expect(await screen.findByText("Chính xác")).toBeInTheDocument();
        expect(screen.getByText("Đã trả lời 1/2")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Nộp bài & chấm điểm" }));
        const submitDialog = screen.getByRole("dialog");
        expect(
            within(submitDialog).getByText(
                "Còn 1 câu chưa trả lời. Vẫn nộp bài và chấm điểm?",
            ),
        ).toBeInTheDocument();
        await user.click(within(submitDialog).getByRole("button", { name: "Nộp bài" }));
        expect(usePracticeStore.getState().sessions[template.id]?.status).toBe(
            "submitted",
        );

        expect(
            await screen.findByRole("heading", {
                name: "Kết quả: 1.0/2.0 điểm (50.0%)",
            }),
        ).toBeInTheDocument();
        expect(screen.getByText(/Chưa trả lời 1/u)).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Xem lại câu 1" })).toHaveAttribute(
            "href",
            "#practice-question-question-1",
        );

        await user.click(screen.getByRole("button", { name: "Làm lại" }));
        const resetDialog = screen.getByRole("dialog");
        expect(
            within(resetDialog).getByText(
                "Làm lại sẽ xóa toàn bộ câu trả lời và kết quả hiện tại. Tiếp tục?",
            ),
        ).toBeInTheDocument();
        await user.click(within(resetDialog).getByRole("button", { name: "Làm lại" }));
        expect(
            screen.queryByRole("heading", { name: /Kết quả:/u }),
        ).not.toBeInTheDocument();
        expect(usePracticeStore.getState().sessions[template.id]?.status).toBe(
            "in-progress",
        );

        unmount();
    });

    it("giữ câu trả lời khi mở lại màn hình thực hành", async () => {
        const user = userEvent.setup();
        const firstMount = renderWithProviders(createAppRoutes(), [
            ROUTES.practice(template.id),
        ]);
        await screen.findByRole("heading", {
            name: "Thực hành: Thì hiện tại",
        });
        await user.click(screen.getByRole("checkbox", { name: "Đáp án đúng" }));
        firstMount.unmount();

        renderWithProviders(createAppRoutes(), [ROUTES.practice(template.id)]);
        expect(
            await screen.findByRole("checkbox", { name: "Đáp án đúng" }),
        ).toBeChecked();
        expect(screen.getByText("Đã trả lời 1/2")).toBeInTheDocument();
    });

    it("đặt lại phiên và cảnh báo khi template được sửa", async () => {
        const updatedTemplate = {
            ...template,
            updatedAt: "2026-02-01T10:00:00.000Z",
        };
        act(() => {
            usePracticeStore
                .getState()
                .startSession(template, new Date("2026-01-02T10:00:00.000Z"), 3);
            usePracticeStore
                .getState()
                .setAnswer(template.id, questions[0].id, ["q1-right"]);
            useTemplateStore.setState({ templates: [updatedTemplate] });
        });

        renderWithProviders(createAppRoutes(), [ROUTES.practice(template.id)]);
        expect(
            await screen.findByText(
                "Bài học đã được chỉnh sửa sau lần làm trước nên tiến độ cũ đã được đặt lại.",
            ),
        ).toBeInTheDocument();
        expect(usePracticeStore.getState().sessions[template.id]?.answers).toEqual({});
    });

    it("chặn bài nháp và hướng người dùng tiếp tục soạn", async () => {
        const draftTemplate = { ...template, status: "draft" as const };
        act(() => useTemplateStore.setState({ templates: [draftTemplate] }));

        renderWithProviders(createAppRoutes(), [ROUTES.practice(draftTemplate.id)]);
        expect(
            await screen.findByText(
                "Bài học này đang là bản nháp nên chưa thể thực hành.",
            ),
        ).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Tiếp tục soạn" })).toHaveAttribute(
            "href",
            `/templates/${draftTemplate.id}/edit`,
        );
        expect(
            screen.queryByRole("button", { name: "Nộp bài & chấm điểm" }),
        ).not.toBeInTheDocument();
    });
});
