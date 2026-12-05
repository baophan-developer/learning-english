import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { TextareaField } from "./index";

interface Values {
    content: string;
}

function TextareaForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({ defaultValues: { content: "" } });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <TextareaField name="content" control={control} label="Nội dung" required />
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledTextareaField() {
    const { control } = useForm<Values>({ defaultValues: { content: "" } });
    return (
        <TextareaField
            name="content"
            control={control}
            label="Nội dung"
            maxLength={20}
            disabled
        />
    );
}

describe("TextareaField", () => {
    it("binds textarea content to React Hook Form", async () => {
        const onSubmit = jest.fn();
        render(<TextareaForm onSubmit={onSubmit} />);

        fireEvent.change(screen.getByLabelText("Nội dung *"), {
            target: { value: "Bài học mẫu" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith(
                { content: "Bài học mẫu" },
                expect.anything(),
            ),
        );
    });

    it("exposes required validation errors", async () => {
        render(<TextareaForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Nội dung là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByLabelText("Nội dung *")).toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("forwards max length and disabled state", () => {
        render(<DisabledTextareaField />);

        expect(screen.getByLabelText("Nội dung")).toBeDisabled();
        expect(screen.getByLabelText("Nội dung")).toHaveAttribute("maxLength", "20");
    });
});
