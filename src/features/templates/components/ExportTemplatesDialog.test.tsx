jest.mock("@/shared/lib/file", () => ({
    downloadJson: jest.fn(),
}));

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { downloadJson } from "@/shared/lib/file";
import type { Template } from "../types";
import { ExportTemplatesDialog } from "./ExportTemplatesDialog";

const templates: Template[] = [
    {
        id: "one",
        title: "Đề ôn tập",
        description: "",
        status: "published",
        knowledge: "",
        questions: [],
        createdAt: "2026-01-01T00:00:00.000Z",
        updatedAt: "2026-01-02T00:00:00.000Z",
    },
    {
        id: "two",
        title: "Bài nháp",
        description: "",
        status: "draft",
        knowledge: "",
        questions: [],
        createdAt: "2026-02-01T00:00:00.000Z",
        updatedAt: "2026-02-02T00:00:00.000Z",
    },
];

describe("ExportTemplatesDialog", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("chọn tất cả mặc định và cập nhật trạng thái chọn một phần", async () => {
        const user = userEvent.setup();
        render(
            <ExportTemplatesDialog
                open
                templates={templates}
                onClose={jest.fn()}
            />,
        );

        expect(screen.getByText("Đã chọn 2/2")).toBeInTheDocument();
        expect(screen.getByRole("checkbox", { name: /Đề ôn tập/ })).toBeChecked();
        await user.click(screen.getByRole("checkbox", { name: /Đề ôn tập/ }));

        const selectAll = screen.getByRole("checkbox", { name: "Chọn tất cả" });
        expect(selectAll).toHaveAttribute("aria-checked", "mixed");
        expect((selectAll as HTMLInputElement).indeterminate).toBe(true);
        expect(screen.getByRole("button", { name: "Export 1 template" })).toBeEnabled();
    });

    it("không cho export khi bỏ chọn toàn bộ template", async () => {
        const user = userEvent.setup();
        render(
            <ExportTemplatesDialog
                open
                templates={templates}
                onClose={jest.fn()}
            />,
        );

        await user.click(screen.getByRole("checkbox", { name: "Chọn tất cả" }));
        expect(screen.getByText("Đã chọn 0/2")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Export 0 template" })).toBeDisabled();
    });

    it("export tệp đã chọn và giữ modal mở nếu quá trình tải lỗi", async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(
            <ExportTemplatesDialog
                open
                templates={templates}
                onClose={onClose}
            />,
        );

        await user.click(screen.getByRole("checkbox", { name: /Bài nháp/ }));
        await user.click(screen.getByRole("button", { name: "Export 1 template" }));

        expect(downloadJson).toHaveBeenCalledWith(
            "de-on-tap.json",
            expect.objectContaining({
                format: "hoc-lieu-templates",
                templates: [templates[0]],
            }),
        );
        expect(onClose).toHaveBeenCalledTimes(1);

        await user.click(screen.getByRole("checkbox", { name: /Bài nháp/ }));
        jest.mocked(downloadJson).mockImplementationOnce(() => {
            throw new Error("Download failed");
        });
        await user.click(screen.getByRole("button", { name: "Export 2 template" }));
        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Không thể tạo hoặc tải tệp export. Vui lòng thử lại.",
        );
    });
});
