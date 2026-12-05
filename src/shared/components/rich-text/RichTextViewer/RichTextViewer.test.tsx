import { render, screen, waitFor } from "@testing-library/react";
import { RichTextViewer } from "./index";

describe("RichTextViewer", () => {
    it("hiển thị nội dung định dạng mà không giữ lại markup nguy hiểm", async () => {
        const onError = jest.fn();
        const originalOnError = window.onerror;
        window.onerror = onError;

        const { container } = render(
            <RichTextViewer
                html={
                    '<h2>Bài học</h2><p>Đoạn văn</p><script>window.onerror("ran")</script><img src="x" onerror="window.onerror(\'ran\')" />'
                }
            />,
        );

        expect(
            await screen.findByRole("heading", { name: "Bài học", level: 2 }),
        ).toBeInTheDocument();
        expect(screen.getByText("Đoạn văn")).toBeInTheDocument();
        await waitFor(() => expect(container.querySelector("img")).toBeInTheDocument());
        expect(container.querySelector("script")).toBeNull();
        expect(container.querySelector("img")).not.toHaveAttribute("onerror");
        expect(onError).not.toHaveBeenCalled();
        window.onerror = originalOnError;
    });

    it("mở liên kết an toàn ở tab mới và loại bỏ scheme không an toàn", async () => {
        const { container } = render(
            <RichTextViewer
                html={
                    '<p><a href="https://example.com">Tài liệu</a> <a href="javascript:alert(1)">Không an toàn</a></p>'
                }
            />,
        );

        const link = await screen.findByRole("link", { name: "Tài liệu" });
        expect(link).toHaveAttribute("target", "_blank");
        expect(link).toHaveAttribute("rel", "noopener noreferrer");
        expect(container.querySelector('a[href^="javascript:"]')).toBeNull();
    });

    it("cập nhật nội dung hiển thị khi HTML đầu vào thay đổi", async () => {
        const { rerender } = render(<RichTextViewer html="<p>Nội dung cũ</p>" />);

        expect(await screen.findByText("Nội dung cũ")).toBeInTheDocument();
        rerender(<RichTextViewer html="<p>Nội dung mới</p>" />);

        expect(await screen.findByText("Nội dung mới")).toBeInTheDocument();
    });
});
