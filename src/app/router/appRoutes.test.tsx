import { screen } from "@testing-library/react";
import { createAppRoutes } from "./appRoutes";
import { ROUTES } from "./routes";
import { renderWithProviders } from "@/test/renderWithProviders";
import { APP_INFO } from "@/app/config/appInfo";
import { act } from "@testing-library/react";
import { useTemplateStore } from "@/features/templates";
import type { Template } from "@/features/templates";
import { usePracticeStore } from "@/features/practice/store/usePracticeStore";
import { storage } from "@/shared/lib/storage";

const practiceTemplate: Template = {
    id: "practice-route-test",
    title: "Bài thực hành",
    description: "",
    status: "published",
    knowledge: "",
    questions: [],
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-01-01T10:00:00.000Z",
};

describe("appRoutes", () => {
    beforeEach(() => {
        act(() => useTemplateStore.setState({ templates: [] }));
        storage.removeItem("english-lesson-practice");
        act(() =>
            usePracticeStore.setState({
                sessions: {},
                storageError: false,
                resetNoticeTemplateId: null,
            }),
        );
    });

    afterEach(() => {
        act(() => useTemplateStore.setState({ templates: [] }));
        storage.removeItem("english-lesson-practice");
        act(() =>
            usePracticeStore.setState({
                sessions: {},
                storageError: false,
                resetNoticeTemplateId: null,
            }),
        );
    });

    it("chuyển trang chủ tới thư viện và đặt tiêu đề theo route", async () => {
        renderWithProviders(createAppRoutes(), [ROUTES.home]);

        expect(
            await screen.findByRole("heading", { name: "Thư viện bài học" }),
        ).toBeInTheDocument();
        expect(document.title).toBe(`Thư viện bài học | ${APP_INFO.name}`);
    });

    it("chuyển route /templates cũ về thư viện", async () => {
        renderWithProviders(createAppRoutes(), [ROUTES.templates]);

        expect(
            await screen.findByRole("heading", { name: "Thư viện bài học" }),
        ).toBeInTheDocument();
    });

    it("hiển thị trang 404 bên trong layout dùng chung", async () => {
        renderWithProviders(createAppRoutes(), ["/duong-dan-khong-ton-tai"]);

        expect(
            await screen.findByRole("heading", { name: "Không tìm thấy trang" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("banner")).toBeInTheDocument();
        expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });

    it("trả về trang 404 cho template không tồn tại", async () => {
        renderWithProviders(createAppRoutes(), [ROUTES.templateEdit("khong-ton-tai")]);

        expect(
            await screen.findByRole("heading", {
                name: "Không tìm thấy trang",
            }),
        ).toBeInTheDocument();
    });

    it("nạp trang thực hành theo template và giữ sáng mục thư viện", async () => {
        act(() => useTemplateStore.setState({ templates: [practiceTemplate] }));
        renderWithProviders(createAppRoutes(), [ROUTES.practice(practiceTemplate.id)]);

        expect(
            await screen.findByRole("heading", {
                name: "Thực hành: Bài thực hành",
            }),
        ).toBeInTheDocument();
        expect(screen.getByText("Bài học này chưa có câu hỏi.")).toBeInTheDocument();
        expect(
            screen.getByRole("button", { name: /Nộp bài & chấm điểm/u }),
        ).toBeDisabled();
        expect(screen.getByRole("link", { name: "Thư viện bài học" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        expect(document.title).toBe(
            `Thực hành: ${practiceTemplate.title} | ${APP_INFO.name}`,
        );
    });

    it("trả trang 404 khi template thực hành không còn tồn tại", async () => {
        renderWithProviders(createAppRoutes(), [
            ROUTES.practice("missing-practice-template"),
        ]);

        expect(
            await screen.findByRole("heading", {
                name: "Không tìm thấy trang",
            }),
        ).toBeInTheDocument();
    });
});
