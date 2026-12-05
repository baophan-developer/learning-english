import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { RadioGroupField } from "./index";

interface Values {
    type: string;
}

function RadioForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({ defaultValues: { type: "" } });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <RadioGroupField
                name="type"
                control={control}
                label="Dạng bài"
                required
                options={[
                    { value: "single", label: "Một đáp án" },
                    { value: "multiple", label: "Nhiều đáp án" },
                ]}
            />
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledRadioGroup() {
    const { control } = useForm<Values>({ defaultValues: { type: "single" } });
    return (
        <RadioGroupField
            name="type"
            control={control}
            label="Dạng bài"
            disabled
            variant="card"
            options={[{ value: "single", label: "Một đáp án" }]}
        />
    );
}

describe("RadioGroupField", () => {
    it("submits the selected radio value", async () => {
        const onSubmit = jest.fn();
        render(<RadioForm onSubmit={onSubmit} />);

        fireEvent.click(screen.getByRole("radio", { name: "Một đáp án" }));
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith({ type: "single" }, expect.anything()),
        );
    });

    it("shows a required validation message", async () => {
        render(<RadioForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Dạng bài là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByRole("radio", { name: "Một đáp án" })).toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("forwards variant and disabled options", () => {
        render(<DisabledRadioGroup />);

        expect(screen.getByRole("radio", { name: "Một đáp án" })).toBeDisabled();
    });
});
