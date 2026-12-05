import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import { RichTextField } from "./index";

interface Values {
    content: string;
}

function RichTextForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit, reset } = useForm<Values>({
        defaultValues: { content: "" },
    });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <RichTextField
                name="content"
                control={control}
                label="Kiến thức bài học"
                required
            />
            <button type="submit">Lưu</button>
            <button
                type="button"
                onClick={() => reset({ content: "<p>Nội dung ban đầu</p>" })}
            >
                Đặt lại
            </button>
        </form>
    );
}

function DisabledRichTextField() {
    const { control } = useForm<Values>({
        defaultValues: { content: "<p>Nội dung</p>" },
    });
    return <RichTextField name="content" control={control} label="Kiến thức" disabled />;
}

describe("RichTextField", () => {
    it("đồng bộ giá trị editor với biểu mẫu", async () => {
        const user = userEvent.setup();
        const onSubmit = jest.fn();
        render(<RichTextForm onSubmit={onSubmit} />);

        const editor = await screen.findByRole("textbox", { name: "Kiến thức bài học" });
        await user.click(editor);
        await user.type(editor, "Nội dung có định dạng");
        await user.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith(
                { content: expect.stringContaining("Nội dung có định dạng") },
                expect.anything(),
            ),
        );
    });

    it("hiển thị lỗi bắt buộc và gắn trạng thái lỗi vào editor", async () => {
        render(<RichTextForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(
            await screen.findByText("Kiến thức bài học là bắt buộc."),
        ).toBeInTheDocument();
        expect(
            await screen.findByRole("textbox", { name: "Kiến thức bài học" }),
        ).toHaveAttribute("aria-invalid", "true");
    });

    it("chuyển trạng thái vô hiệu hóa vào editor", () => {
        render(<DisabledRichTextField />);

        expect(screen.getByRole("textbox", { name: "Kiến thức" })).toHaveAttribute(
            "contenteditable",
            "false",
        );
    });

    it("cập nhật nội dung editor khi đặt lại biểu mẫu", async () => {
        render(<RichTextForm onSubmit={jest.fn()} />);

        fireEvent.click(await screen.findByRole("button", { name: "Đặt lại" }));
        expect(await screen.findByText("Nội dung ban đầu")).toBeInTheDocument();
    });
});
