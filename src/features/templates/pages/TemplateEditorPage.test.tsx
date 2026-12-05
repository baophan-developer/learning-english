import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAppRoutes } from "@/app/router/appRoutes";
import { ROUTES } from "@/app/router/routes";
import { renderWithProviders } from "@/test/renderWithProviders";
import { storage } from "@/shared/lib/storage";
import { useToastStore } from "@/shared/components/ui";
import { useTemplateDraftStore } from "../store/useTemplateDraftStore";
import { useTemplateDraftStatusStore } from "../store/useTemplateDraftStatusStore";
import { useTemplateStore } from "../store/useTemplateStore";
import type { MultipleChoiceQuestion } from "@/features/exercises";

async function addMultipleChoiceQuestion(
    user: ReturnType<typeof userEvent.setup>,
    prompt: string,
) {
    await user.type(screen.getByLabelText(/Đề bài/), prompt);
    await user.type(screen.getByLabelText("Phương án 1"), "Đáp án đúng");
    await user.type(screen.getByLabelText("Phương án 2"), "Đáp án sai");
    await user.tab();

    const addButton = screen.getByRole("button", {
        name: "+ Thêm vào template",
    });
    await waitFor(() => expect(addButton).toBeEnabled());
    await user.click(addButton);
}

describe("TemplateEditorPage", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-templates");
        storage.removeItem("english-lesson-template-drafts");
        act(() => {
            useTemplateStore.setState({ templates: [] });
            useTemplateDraftStore.setState({ drafts: {} });
            useTemplateDraftStatusStore.setState({ errors: {} });
            useToastStore.getState().clearToasts();
        });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-templates");
        storage.removeItem("english-lesson-template-drafts");
        act(() => {
            useTemplateStore.setState({ templates: [] });
            useTemplateDraftStore.setState({ drafts: {} });
            useTemplateDraftStatusStore.setState({ errors: {} });
            useToastStore.getState().clearToasts();
        });
    });

    it("soạn, sắp xếp, sửa và lưu template rồi chuyển sang trang chỉnh sửa", async () => {
        const user = userEvent.setup();
        renderWithProviders(createAppRoutes(), [ROUTES.templateNew]);

        await screen.findByRole(
            "heading",
            {
                name: "Khởi tạo template bài tập",
            },
            { timeout: 5000 },
        );
        await user.type(screen.getByLabelText(/Tên bài học \/ Chủ đề/), "Bài kiểm tra");
        await addMultipleChoiceQuestion(user, "Câu hỏi thứ nhất?");
        await addMultipleChoiceQuestion(user, "Câu hỏi thứ hai?");

        expect(screen.getByText("2 câu hỏi · Tổng 4.0 điểm")).toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Chuyển câu 2 lên" }));
        expect(
            screen.getByRole("button", {
                name: "Sửa câu hỏi 1: Câu hỏi thứ hai?",
            }),
        ).toBeInTheDocument();

        await user.click(
            screen.getByRole("button", {
                name: "Sửa câu hỏi 1: Câu hỏi thứ hai?",
            }),
        );
        const prompt = screen.getByLabelText(/Đề bài/);
        expect(prompt).toHaveValue("Câu hỏi thứ hai?");
        await user.clear(prompt);
        await user.type(prompt, "Câu hỏi đã cập nhật?");
        await user.tab();
        const updateButton = screen.getByRole("button", {
            name: "Cập nhật câu hỏi",
        });
        await waitFor(() => expect(updateButton).toBeEnabled());
        await user.click(updateButton);

        expect(
            screen.getByRole("button", {
                name: "Sửa câu hỏi 1: Câu hỏi đã cập nhật?",
            }),
        ).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Lưu template" }));

        await screen.findByRole(
            "heading",
            {
                name: "Chỉnh sửa template bài tập",
            },
            { timeout: 5000 },
        );
        expect(screen.getByLabelText(/Tên bài học \/ Chủ đề/)).toHaveValue(
            "Bài kiểm tra",
        );
        expect(useTemplateStore.getState().templates).toHaveLength(1);
        expect(useTemplateStore.getState().templates[0].questions).toHaveLength(2);
    }, 20000);

    it("báo lỗi khi lưu thiếu tiêu đề và câu hỏi, đồng thời focus trường đầu tiên", async () => {
        const user = userEvent.setup();
        renderWithProviders(createAppRoutes(), [ROUTES.templateNew]);

        await screen.findByRole("heading", {
            name: "Khởi tạo template bài tập",
        });
        await user.click(screen.getByRole("button", { name: "Lưu template" }));

        expect(
            await screen.findByText("Vui lòng kiểm tra lại các trường được đánh dấu"),
        ).toBeInTheDocument();
        expect(screen.getByLabelText(/Tên bài học \/ Chủ đề/)).toHaveFocus();
    });

    it("xác nhận trước khi đổi dạng khi câu hỏi đang soạn có thay đổi", async () => {
        const user = userEvent.setup();
        renderWithProviders(createAppRoutes(), [ROUTES.templateNew]);

        await screen.findByRole("heading", {
            name: "Khởi tạo template bài tập",
        });
        await user.type(screen.getByLabelText(/Đề bài/), "Câu đang soạn");
        await user.click(screen.getByRole("radio", { name: "Trắc nghiệm một đáp án" }));

        expect(
            await screen.findByRole("heading", { name: "Đổi dạng bài tập?" }),
        ).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Đổi dạng" }));
        expect(
            screen.getByRole("radio", { name: "Trắc nghiệm một đáp án" }),
        ).toHaveAttribute("aria-checked", "true");
        expect(screen.getByLabelText(/Đề bài/)).toHaveValue("");
    });

    it("chọn dạng điền khuyết, đồng bộ đáp án và thêm câu vào template", async () => {
        const user = userEvent.setup();
        renderWithProviders(createAppRoutes(), [ROUTES.templateNew]);

        await screen.findByRole("heading", {
            name: "Khởi tạo template bài tập",
        });
        expect(screen.getByText("7 dạng bài tập")).toBeInTheDocument();
        await user.click(screen.getByRole("radio", { name: "Điền vào chỗ trống" }));
        await user.type(
            screen.getByRole("textbox", { name: /Câu có chỗ trống/ }),
            "She ___ happy",
        );
        await user.type(
            await screen.findByRole("textbox", {
                name: /Đáp án chấp nhận 1/,
            }),
            "is",
        );

        const addButton = screen.getByRole("button", {
            name: "+ Thêm vào template",
        });
        await waitFor(() => expect(addButton).toBeEnabled());
        await user.click(addButton);

        expect(
            screen.getByRole("button", {
                name: "Sửa câu hỏi 1: She [___] happy",
            }),
        ).toBeInTheDocument();
        expect(
            within(screen.getByRole("listitem")).getByText("Điền vào chỗ trống"),
        ).toBeInTheDocument();
    });

    it("khôi phục bản nháp đã lưu khi mở trang tạo template", async () => {
        const user = userEvent.setup();
        useTemplateDraftStore.setState({
            drafts: {
                new: {
                    title: "Bản nháp được khôi phục",
                    description: "",
                    status: "draft",
                    knowledge: "",
                    questions: [],
                    savedAt: new Date().toISOString(),
                },
            },
        });
        renderWithProviders(createAppRoutes(), [ROUTES.templateNew]);

        await user.click(await screen.findByRole("button", { name: "Khôi phục" }));
        expect(screen.getByLabelText(/Tên bài học \/ Chủ đề/)).toHaveValue(
            "Bản nháp được khôi phục",
        );
    });

    it("xóa câu hỏi sau khi xác nhận và chuyển focus về tiêu đề danh sách", async () => {
        const user = userEvent.setup();
        const question: MultipleChoiceQuestion = {
            id: "question-delete",
            type: "multiple-choice",
            prompt: "Câu hỏi cần xóa",
            points: 2,
            hints: [],
            options: [
                { id: "option-delete-1", text: "Đúng", correct: true },
                { id: "option-delete-2", text: "Sai", correct: false },
            ],
        };
        useTemplateStore.getState().addTemplate({
            id: "template-delete",
            title: "Bài học",
            description: "",
            status: "published",
            knowledge: "",
            questions: [question],
            createdAt: "2026-01-01T10:00:00.000Z",
            updatedAt: "2026-01-01T10:00:00.000Z",
        });
        renderWithProviders(createAppRoutes(), [ROUTES.templateEdit("template-delete")]);

        await user.click(
            await screen.findByRole("button", {
                name: "Xóa câu hỏi 1",
            }),
        );
        expect(
            await screen.findByRole("heading", { name: "Xóa câu 1?" }),
        ).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Xóa câu hỏi" }));

        expect(screen.getByText("Chưa có câu hỏi nào")).toBeInTheDocument();
        await waitFor(() => {
            expect(
                screen.getByRole("heading", {
                    name: "Danh sách câu hỏi trong template",
                }),
            ).toHaveFocus();
        });
    });
});
