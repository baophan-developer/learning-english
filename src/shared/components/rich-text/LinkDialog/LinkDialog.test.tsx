import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EditorContent, useEditor } from "@tiptap/react";
import { createRichTextExtensions } from "../extensions";
import { LinkDialog } from "./index";

function LinkDialogHarness({ onClose }: { onClose: jest.Mock }) {
    const editor = useEditor({
        extensions: createRichTextExtensions(),
        content: "<p>Lesson</p>",
    });

    return editor ? (
        <>
            <EditorContent editor={editor} />
            <button
                type="button"
                onClick={() => editor.commands.setTextSelection({ from: 1, to: 7 })}
            >
                Chọn văn bản
            </button>
            <LinkDialog editor={editor} open onClose={onClose} />
        </>
    ) : null;
}

describe("LinkDialog", () => {
    it("gắn URL web an toàn vào đoạn văn bản đã chọn", async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(<LinkDialogHarness onClose={onClose} />);

        await user.click(screen.getByRole("button", { name: "Chọn văn bản" }));
        await user.type(screen.getByLabelText("Địa chỉ liên kết"), "https://example.com");
        await user.click(screen.getByRole("button", { name: "Lưu liên kết" }));

        expect(onClose).toHaveBeenCalledTimes(1);
        expect(await screen.findByRole("link", { name: "Lesson" })).toHaveAttribute(
            "href",
            "https://example.com",
        );
    });

    it("từ chối URL javascript và hiển thị thông báo có thể truy cập", async () => {
        const user = userEvent.setup();
        render(<LinkDialogHarness onClose={jest.fn()} />);

        const input = screen.getByLabelText("Địa chỉ liên kết");
        await user.type(input, "javascript:alert(1)");
        fireEvent.submit(input.closest("form")!);

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Nhập liên kết bắt đầu bằng http, https hoặc mailto.",
        );
        expect(input).toHaveAttribute("aria-invalid", "true");
    });

    it("hiển thị hộp thoại có nhãn và đóng khi hủy", async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(<LinkDialogHarness onClose={onClose} />);

        expect(screen.getByRole("dialog", { name: "Chèn liên kết" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "Hủy" }));
        expect(onClose).toHaveBeenCalled();
    });
});
