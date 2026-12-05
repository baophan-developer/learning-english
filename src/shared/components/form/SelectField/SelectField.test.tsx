import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { SelectField } from "./index";

interface Values {
    level: string;
}

function SelectForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({ defaultValues: { level: "" } });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <SelectField name="level" control={control} label="Cấp độ" required>
                <option value="">Chọn cấp độ</option>
                <option value="basic">Cơ bản</option>
            </SelectField>
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledSelectField() {
    const { control } = useForm<Values>({ defaultValues: { level: "basic" } });
    return (
        <SelectField name="level" control={control} label="Cấp độ" disabled>
            <option value="basic">Cơ bản</option>
        </SelectField>
    );
}

describe("SelectField", () => {
    it("registers the selected option", async () => {
        const onSubmit = jest.fn();
        render(<SelectForm onSubmit={onSubmit} />);

        fireEvent.change(screen.getByLabelText("Cấp độ *"), {
            target: { value: "basic" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith({ level: "basic" }, expect.anything()),
        );
    });

    it("shows required validation and invalid state", async () => {
        render(<SelectForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Cấp độ là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByLabelText("Cấp độ *")).toHaveAttribute("aria-invalid", "true");
    });

    it("supports disabled select controls", () => {
        render(<DisabledSelectField />);

        expect(screen.getByLabelText("Cấp độ")).toBeDisabled();
    });
});
