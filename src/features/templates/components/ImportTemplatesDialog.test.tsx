import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { useToastStore } from "@/shared/components/ui";
import { storage } from "@/shared/lib/storage";
import { useTemplateStore } from "../store/useTemplateStore";
import { ImportTemplatesDialog } from "./ImportTemplatesDialog";

function importFile(
    title = "Bài học mới",
    status: "draft" | "published" = "draft",
): File {
    return new File(
        [
            JSON.stringify({
                format: "hoc-lieu-templates",
                schemaVersion: 2,
                templates: [
                    {
                        id: "ignored-file-id",
                        title,
                        description: "",
                        status,
                        knowledge: "",
                        questions: [],
                        createdAt: "2026-01-01T00:00:00.000Z",
                    },
                ],
            }),
        ],
        `${title}.json`,
        { type: "application/json" },
    );
}

function DialogHarness() {
    const [open, setOpen] = useState(true);
    return <ImportTemplatesDialog open={open} onClose={() => setOpen(false)} />;
}

describe("ImportTemplatesDialog", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-templates");
        act(() => {
            useTemplateStore.setState({ templates: [] });
            useToastStore.getState().clearToasts();
        });
    });

    afterEach(() => {
        jest.restoreAllMocks();
        storage.removeItem("english-lesson-templates");
        act(() => useTemplateStore.setState({ templates: [] }));
    });

    it("hiển thị giao diện ban đầu và import tệp hợp lệ", async () => {
        const user = userEvent.setup();
        render(<DialogHarness />);

        expect(
            screen.getByRole("dialog", { name: "Import template bài học" }),
        ).toHaveAccessibleDescription(
            "Tải lên tệp JSON chứa cấu trúc kiến thức và bộ câu hỏi để thêm vào Kho template.",
        );
        expect(
            screen.getByText("Kéo thả tệp vào đây hoặc nhấn để chọn tệp"),
        ).toBeInTheDocument();
        expect(
            screen.getByRole("checkbox", {
                name: "Ghi đè nếu trùng tên template đã có trong kho",
            }),
        ).toBeChecked();
        expect(screen.getByRole("button", { name: "Xác nhận import" })).toBeDisabled();

        await user.upload(screen.getByLabelText("Chọn tệp JSON để import"), importFile());

        expect(await screen.findByText(/Sẵn sàng import/)).toBeInTheDocument();
        expect(screen.getByText(/Tìm thấy\s*1\s*template/)).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Xác nhận import" }));

        await waitFor(() =>
            expect(useTemplateStore.getState().templates).toHaveLength(1),
        );
        expect(useTemplateStore.getState().templates[0]).toMatchObject({
            id: expect.any(String),
            title: "Bài học mới",
            updatedAt: expect.any(String),
        });
        expect(useToastStore.getState().toasts[0].message).toBe("Đã import 1 template");
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("báo lỗi tệp và nêu rõ cảnh báo khi có template trùng tên", async () => {
        const user = userEvent.setup();
        useTemplateStore.setState({
            templates: [
                {
                    id: "saved",
                    title: "Bài học mới",
                    description: "",
                    status: "draft",
                    knowledge: "",
                    questions: [],
                    createdAt: "2025-01-01T00:00:00.000Z",
                    updatedAt: "2025-01-01T00:00:00.000Z",
                },
            ],
        });
        render(<DialogHarness />);
        const input = screen.getByLabelText("Chọn tệp JSON để import");

        await user.upload(input, new File(["{"], "loi.json"));
        expect(
            await screen.findByText("Tệp không phải JSON hợp lệ."),
        ).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Xác nhận import" })).toBeDisabled();

        await user.click(screen.getByRole("button", { name: "Bỏ tệp đã chọn" }));
        await user.upload(screen.getByLabelText("Chọn tệp JSON để import"), importFile());
        expect(await screen.findByText(/Sẵn sàng import/)).toBeInTheDocument();
        expect(screen.getByText(/1 template trùng tên sẽ bị ghi đè/)).toBeInTheDocument();
        await user.click(
            screen.getByRole("checkbox", {
                name: "Ghi đè nếu trùng tên template đã có trong kho",
            }),
        );
        expect(
            screen.getByText("1 template trùng tên sẽ được thêm dưới dạng bản sao."),
        ).toBeInTheDocument();
    });

    it("chỉ lấy tệp đầu tiên khi thả nhiều tệp", async () => {
        render(<DialogHarness />);
        const zone = screen.getByRole("button", {
            name: "Chọn tệp từ máy",
        }).parentElement;

        fireEvent.drop(zone as HTMLElement, {
            dataTransfer: {
                files: [importFile("Được chọn"), importFile("Bỏ qua")],
            },
        });

        expect(await screen.findByText(/Sẵn sàng import/)).toBeInTheDocument();
        expect(screen.getByRole("status")).toHaveTextContent(
            "Mỗi lần chỉ import một tệp. Đã chọn tệp đầu tiên.",
        );
        expect(screen.getByText("Được chọn.json")).toBeInTheDocument();
        expect(screen.queryByText(/Bỏ qua/)).not.toBeInTheDocument();
    });

    it("giữ modal mở và báo lỗi khi storage đầy", async () => {
        const user = userEvent.setup();
        render(<DialogHarness />);
        await user.upload(screen.getByLabelText("Chọn tệp JSON để import"), importFile());
        expect(await screen.findByText(/Sẵn sàng import/)).toBeInTheDocument();

        jest.spyOn(storage, "setItem").mockImplementation(() => {
            throw new DOMException("Storage full", "QuotaExceededError");
        });
        await user.click(screen.getByRole("button", { name: "Xác nhận import" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Không đủ dung lượng lưu trữ của trình duyệt.",
        );
        expect(screen.getByRole("dialog")).toBeInTheDocument();
        expect(useTemplateStore.getState().templates).toEqual([]);
    });
});
