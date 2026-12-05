import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { TextField } from "./index";

interface Values {
    title: string;
}

function TextForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({ defaultValues: { title: "" } });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <TextField name="title" control={control} label="Tên bài học" required />
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledTextField() {
    const { control } = useForm<Values>({ defaultValues: { title: "" } });
    return <TextField name="title" control={control} label="Tên bài học" disabled />;
}

describe("TextField", () => {
    it("registers the input value with React Hook Form", async () => {
        const onSubmit = jest.fn();
        render(<TextForm onSubmit={onSubmit} />);

        fireEvent.change(screen.getByLabelText("Tên bài học *"), {
            target: { value: "Từ vựng" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith(
                { title: "Từ vựng" },
                expect.anything(),
            ),
        );
    });

    it("shows a required validation error accessibly", async () => {
        render(<TextForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Tên bài học là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByLabelText("Tên bài học *")).toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("forwards disabled state", () => {
        render(<DisabledTextField />);

        expect(screen.getByLabelText("Tên bài học")).toBeDisabled();
    });
});
