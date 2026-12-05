import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { storage } from "@/shared/lib/storage";
import type { Template } from "../types";
import { useTemplateStore } from "../store/useTemplateStore";
import { ImportExportBar } from "./ImportExportBar";

const template: Template = {
    id: "saved",
    title: "Đề ôn tập",
    description: "",
    status: "draft",
    knowledge: "",
    questions: [],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("ImportExportBar", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-templates");
        act(() => useTemplateStore.setState({ templates: [] }));
    });

    afterEach(() => {
        storage.removeItem("english-lesson-templates");
        act(() => useTemplateStore.setState({ templates: [] }));
    });

    it("mở và đóng modal import, trả focus về nút gọi", async () => {
        const user = userEvent.setup();
        render(<ImportExportBar />);

        const importButton = screen.getByRole("button", { name: "Import template" });
        expect(importButton).toBeEnabled();
        expect(screen.getByRole("button", { name: "Export template" })).toBeDisabled();

        await user.click(importButton);
        expect(
            screen.getByRole("dialog", { name: "Import template bài học" }),
        ).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Đóng" }));
        expect(importButton).toHaveFocus();
    });

    it("mở modal export với template trong kho", async () => {
        const user = userEvent.setup();
        useTemplateStore.setState({ templates: [template] });
        render(<ImportExportBar />);

        await user.click(screen.getByRole("button", { name: "Export template" }));
        expect(
            screen.getByRole("dialog", { name: "Export template" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("checkbox", { name: /Đề ôn tập/ })).toBeChecked();
    });
});
