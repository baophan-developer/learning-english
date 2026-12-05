import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { NumberField } from "./index";

interface Values {
    points: number | undefined;
}

function NumberForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({ defaultValues: { points: 2 } });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <NumberField name="points" control={control} label="Điểm" min={0} max={5} />
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledNumberField() {
    const { control } = useForm<Values>({ defaultValues: { points: 2 } });
    return <NumberField name="points" control={control} label="Điểm" disabled />;
}

function RequiredNumberForm() {
    const { control, handleSubmit } = useForm<Values>({
        defaultValues: { points: undefined },
    });
    return (
        <form noValidate onSubmit={handleSubmit(jest.fn())}>
            <NumberField name="points" control={control} label="Điểm" required />
            <button type="submit">Lưu</button>
        </form>
    );
}

describe("NumberField", () => {
    it("stores number values and increments through the stepper", async () => {
        const onSubmit = jest.fn();
        render(<NumberForm onSubmit={onSubmit} />);

        fireEvent.click(screen.getByRole("button", { name: "Tăng Điểm" }));
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith({ points: 3 }, expect.anything()),
        );
    });

    it("shows required errors from React Hook Form", async () => {
        render(<RequiredNumberForm />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Điểm là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByLabelText("Điểm *")).toHaveAttribute("aria-invalid", "true");
    });

    it("respects disabled state", () => {
        render(<DisabledNumberField />);

        expect(screen.getByLabelText("Điểm")).toBeDisabled();
    });
});
