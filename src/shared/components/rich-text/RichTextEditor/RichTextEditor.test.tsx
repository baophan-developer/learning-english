import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RichTextEditor } from "./index";

describe("RichTextEditor", () => {
    it("hiển thị HTML ban đầu và phát HTML mới khi nhập", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        const { rerender } = render(
            <RichTextEditor value="<p>Xin chào</p>" onChange={onChange} />,
        );
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        expect(editor).toHaveTextContent("Xin chào");
        expect(onChange).not.toHaveBeenCalled();
        rerender(<RichTextEditor value="" onChange={onChange} />);
        await waitFor(() => expect(editor).toHaveTextContent(""));
        await user.click(editor);
        await user.type(editor, "Nội dung mới");

        await waitFor(() =>
            expect(onChange).toHaveBeenLastCalledWith("<p>Nội dung mới</p>"),
        );
    });

    it("trả về chuỗi rỗng khi xóa toàn bộ nội dung", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        render(<RichTextEditor value="<p>Gỡ nội dung</p>" onChange={onChange} />);
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        await user.click(editor);
        await user.keyboard("{Control>}a{/Control}{Backspace}");

        await waitFor(() => expect(onChange).toHaveBeenLastCalledWith(""));
    });

    it("đồng bộ giá trị từ bên ngoài và hỗ trợ trạng thái vô hiệu hóa", async () => {
        const onChange = jest.fn();
        const { rerender } = render(
            <RichTextEditor value="<p>Ban đầu</p>" onChange={onChange} />,
        );
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        rerender(
            <RichTextEditor value="<p>Nội dung mới</p>" onChange={onChange} disabled />,
        );

        await waitFor(() => expect(editor).toHaveTextContent("Nội dung mới"));
        expect(editor).toHaveAttribute("contenteditable", "false");
        expect(onChange).not.toHaveBeenCalled();
    });

    it("hiển thị placeholder và thông báo số ký tự", async () => {
        render(
            <RichTextEditor
                value=""
                onChange={jest.fn()}
                placeholder="Viết kiến thức tại đây"
                maxLength={100}
            />,
        );

        await screen.findByRole("textbox", { name: "Nội dung bài học" });
        expect(document.querySelector("[data-placeholder]")).toHaveAttribute(
            "data-placeholder",
            "Viết kiến thức tại đây",
        );
        expect(screen.getByText("0 / 100 ký tự")).toBeInTheDocument();
    });

    it("định dạng chữ đậm và phản ánh trạng thái đang bật", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        render(<RichTextEditor value="" onChange={onChange} />);
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        await user.click(editor);
        await user.click(screen.getByRole("button", { name: "Đậm" }));
        expect(screen.getByRole("button", { name: "Đậm" })).toHaveAttribute(
            "aria-pressed",
            "true",
        );
        await user.type(editor, "In đậm");

        await waitFor(() =>
            expect(onChange).toHaveBeenLastCalledWith("<p><strong>In đậm</strong></p>"),
        );
    });

    it("định dạng tiêu đề và hỗ trợ hoàn tác, làm lại, xóa định dạng", async () => {
        const user = userEvent.setup();
        render(<RichTextEditor value="<p>Tiêu đề</p>" onChange={jest.fn()} />);
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        await user.click(editor);
        await user.selectOptions(
            screen.getByRole("combobox", { name: "Kiểu đoạn" }),
            "h2",
        );
        await waitFor(() =>
            expect(editor.querySelector("h2")).toHaveTextContent("Tiêu đề"),
        );

        await user.click(screen.getByRole("button", { name: "Hoàn tác" }));
        await waitFor(() =>
            expect(editor.querySelector("p")).toHaveTextContent("Tiêu đề"),
        );
        await user.click(screen.getByRole("button", { name: "Làm lại" }));
        await waitFor(() =>
            expect(editor.querySelector("h2")).toHaveTextContent("Tiêu đề"),
        );
        await user.click(screen.getByRole("button", { name: "Xóa định dạng" }));
        await waitFor(() => expect(editor.querySelector("h2")).toBeNull());
    });

    it("định dạng danh sách chấm", async () => {
        const user = userEvent.setup();
        render(<RichTextEditor value="<p>One</p>" onChange={jest.fn()} />);
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        await user.click(editor);
        await user.click(screen.getByRole("button", { name: "Danh sách chấm" }));

        await waitFor(() =>
            expect(editor.querySelector("ul li")).toHaveTextContent("One"),
        );
    });

    it("định dạng danh sách số", async () => {
        const user = userEvent.setup();
        const onChange = jest.fn();
        render(<RichTextEditor value="<p>One</p>" onChange={onChange} />);
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        await user.click(editor);
        await user.click(screen.getByRole("button", { name: "Danh sách số" }));

        await waitFor(() =>
            expect(onChange).toHaveBeenLastCalledWith(expect.stringContaining("<ol>")),
        );
        expect(editor.querySelector("ol")).toBeInTheDocument();
    });

    it("chỉ hiển thị thanh công cụ cơ bản và vùng trạng thái tùy chỉnh", async () => {
        render(
            <RichTextEditor
                value=""
                onChange={jest.fn()}
                toolbar="basic"
                status={<div role="status">86 từ · Tiếng Việt</div>}
            />,
        );

        await screen.findByRole("textbox", { name: "Nội dung bài học" });
        expect(screen.getByRole("button", { name: "Đậm" })).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Hoàn tác" })).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Làm lại" })).not.toBeInTheDocument();
        expect(screen.getByRole("status")).toHaveTextContent("86 từ · Tiếng Việt");
    });

    it("chèn bảng và chỉ bật thao tác bảng khi con trỏ ở bên trong", async () => {
        const user = userEvent.setup();
        render(<RichTextEditor value="<p>Ngoài bảng</p>" onChange={jest.fn()} />);
        const editor = await screen.findByRole("textbox", { name: "Nội dung bài học" });

        expect(screen.getByRole("button", { name: "Thêm hàng" })).toBeDisabled();
        await user.click(editor);
        await user.click(screen.getByRole("button", { name: "Chèn bảng" }));

        await waitFor(() => expect(editor.querySelectorAll("table tr")).toHaveLength(3));
        expect(screen.getByRole("button", { name: "Thêm hàng" })).toBeEnabled();
        await user.click(screen.getByRole("button", { name: "Thêm hàng" }));
        await waitFor(() => expect(editor.querySelectorAll("table tr")).toHaveLength(4));
        await user.click(screen.getByRole("button", { name: "Thêm cột" }));
        await waitFor(() =>
            expect(
                editor.querySelectorAll(
                    "table tr:first-child th, table tr:first-child td",
                ),
            ).toHaveLength(4),
        );
        await user.click(screen.getByRole("button", { name: "Xóa cột" }));
        await waitFor(() =>
            expect(
                editor.querySelectorAll(
                    "table tr:first-child th, table tr:first-child td",
                ),
            ).toHaveLength(3),
        );
        await user.click(screen.getByRole("button", { name: "Xóa hàng" }));
        await waitFor(() => expect(editor.querySelectorAll("table tr")).toHaveLength(3));
        await user.click(screen.getByRole("button", { name: "Xóa bảng" }));
        await waitFor(() => expect(editor.querySelector("table")).toBeNull());
    });
});
