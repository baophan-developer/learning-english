import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { SwitchField } from "./index";

interface Values {
    public: boolean;
}

function SwitchForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({
        defaultValues: { public: false },
    });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <SwitchField name="public" control={control} label="Công khai" required />
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledSwitchField() {
    const { control } = useForm<Values>({ defaultValues: { public: false } });
    return <SwitchField name="public" control={control} label="Công khai" disabled />;
}

describe("SwitchField", () => {
    it("stores the switch boolean value", async () => {
        const onSubmit = jest.fn();
        render(<SwitchForm onSubmit={onSubmit} />);

        fireEvent.click(screen.getByRole("switch", { name: "Công khai *" }));
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith({ public: true }, expect.anything()),
        );
    });

    it("validates a required switch and presents an error", async () => {
        render(<SwitchForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Công khai là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByRole("switch", { name: "Công khai *" })).toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("forwards disabled state", () => {
        render(<DisabledSwitchField />);

        expect(screen.getByRole("switch", { name: "Công khai" })).toBeDisabled();
    });
});
