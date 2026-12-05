import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EditorContent, useEditor } from "@tiptap/react";
import { createRichTextExtensions } from "../extensions";
import { MAX_IMAGE_SIZE_BYTES } from "./imageUtils";
import { ImageDialog } from "./index";

function ImageDialogHarness({ onClose }: { onClose: jest.Mock }) {
    const editor = useEditor({
        extensions: createRichTextExtensions(),
        content: "<p>Lesson</p>",
    });

    return editor ? (
        <>
            <EditorContent editor={editor} />
            <ImageDialog editor={editor} open onClose={onClose} />
        </>
    ) : null;
}

describe("ImageDialog", () => {
    it("chèn ảnh từ URL http", async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(<ImageDialogHarness onClose={onClose} />);

        await user.type(
            screen.getByLabelText("Địa chỉ ảnh"),
            "https://example.com/lesson.png",
        );
        await user.type(screen.getByLabelText("Mô tả ảnh"), "Minh họa bài học");
        await user.click(screen.getByRole("button", { name: "Chèn ảnh" }));

        expect(onClose).toHaveBeenCalledTimes(1);
        expect(
            await screen.findByRole("img", { name: "Minh họa bài học" }),
        ).toHaveAttribute("src", "https://example.com/lesson.png");
    });

    it("từ chối tệp ảnh vượt quá 500 KB", async () => {
        const user = userEvent.setup();
        render(<ImageDialogHarness onClose={jest.fn()} />);

        await user.click(screen.getByRole("button", { name: "Từ tệp ảnh" }));
        const file = new File([new Uint8Array(MAX_IMAGE_SIZE_BYTES + 1)], "qua-lon.png", {
            type: "image/png",
        });
        await user.upload(screen.getByLabelText("Tệp ảnh (tối đa 500 KB)"), file);
        await user.click(screen.getByRole("button", { name: "Chèn ảnh" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Ảnh vượt quá giới hạn 500 KB.",
        );
    });

    it("từ chối scheme URL ảnh không hợp lệ", async () => {
        const user = userEvent.setup();
        render(<ImageDialogHarness onClose={jest.fn()} />);

        await user.type(screen.getByLabelText("Địa chỉ ảnh"), "javascript:alert(1)");
        await user.click(screen.getByRole("button", { name: "Chèn ảnh" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "Nhập địa chỉ ảnh hợp lệ bắt đầu bằng http hoặc https.",
        );
    });
});
