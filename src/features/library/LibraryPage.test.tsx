import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { RouteObject } from "react-router-dom";
import { ROUTES } from "@/app/router/routes";
import { useTemplateStore } from "@/features/templates";
import { renderWithProviders } from "@/test/renderWithProviders";
import type { Template } from "@/features/templates";
import { LibraryPage } from "./LibraryPage";

const templates: Template[] = [
    {
        id: "older",
        title: "Bài học cũ",
        description: "Mô tả cũ",
        level: "basic",
        status: "published",
        knowledge: "",
        questions: [],
        createdAt: "2026-12-01T10:00:00.000Z",
        updatedAt: "2026-12-03T10:00:00.000Z",
    },
    {
        id: "newer",
        title: "Thì Hiện Tại",
        description: "Chủ điểm ngữ pháp",
        level: "intermediate",
        status: "draft",
        knowledge: "",
        questions: [],
        createdAt: "2026-12-02T10:00:00.000Z",
        updatedAt: "2026-12-05T10:00:00.000Z",
    },
];

const routes: RouteObject[] = [
    { path: ROUTES.library, Component: LibraryPage },
    { path: ROUTES.templateNew, element: <h1>Soạn bài học mới</h1> },
    { path: ROUTES.templateEditPattern, element: <h1>Soạn bài học</h1> },
];

describe("LibraryPage", () => {
    beforeEach(() => {
        act(() => useTemplateStore.setState({ templates: [] }));
    });

    afterEach(() => {
        act(() => useTemplateStore.setState({ templates: [] }));
    });

    it("shows saved templates newest first and searches by title", async () => {
        const user = userEvent.setup();
        useTemplateStore.setState({ templates });
        renderWithProviders(routes, [ROUTES.library]);

        const list = screen.getByRole("list", { name: "Danh sách bài học" });
        const lessonHeadings = within(list).getAllByRole("heading");
        expect(lessonHeadings.map((heading) => heading.textContent)).toEqual([
            "Thì Hiện Tại",
            "Bài học cũ",
        ]);
        expect(screen.getByText("Bản nháp")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Tạo bài học mới" })).toHaveAttribute(
            "href",
            ROUTES.templateNew,
        );
        expect(
            screen.getByRole("button", { name: "Import template" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Export template" })).toBeEnabled();

        await user.type(
            screen.getByRole("searchbox", { name: "Tìm bài học" }),
            "thi hien tai",
        );
        await waitFor(() =>
            expect(screen.getByText("Hiển thị 1 bài học")).toBeInTheDocument(),
        );
        expect(screen.getByRole("heading", { name: "Thì Hiện Tại" })).toBeInTheDocument();
        expect(screen.queryByRole("heading", { name: "Bài học cũ" })).toBeNull();
    });

    it("filters by level and shows the no-match state", async () => {
        const user = userEvent.setup();
        useTemplateStore.setState({ templates });
        renderWithProviders(routes, [ROUTES.library]);

        await user.selectOptions(
            screen.getByRole("combobox", { name: "Cấp độ:" }),
            "advanced",
        );
        expect(
            await screen.findByRole("heading", {
                name: "Không tìm thấy bài học phù hợp.",
            }),
        ).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Xóa bộ lọc" }));
        expect(
            await screen.findByRole("heading", { name: "Thì Hiện Tại" }),
        ).toBeInTheDocument();
    });

    it("shows the initial empty state, disables export, and opens import", async () => {
        const user = userEvent.setup();
        renderWithProviders(routes, [ROUTES.library]);

        expect(
            screen.getByText("Tạo bài học đầu tiên hoặc import từ tệp JSON."),
        ).toBeInTheDocument();
        expect(screen.queryByRole("searchbox", { name: "Tìm bài học" })).toBeNull();
        const importButtons = screen.getAllByRole("button", {
            name: "Import template",
        });
        expect(importButtons).toHaveLength(2);
        expect(importButtons[0]).toBeEnabled();
        expect(importButtons[1]).toBeEnabled();
        expect(screen.getByRole("button", { name: "Export template" })).toBeDisabled();
        await user.click(importButtons[1]);
        expect(
            screen.getByRole("dialog", { name: "Import template bài học" }),
        ).toBeInTheDocument();
    });
});
