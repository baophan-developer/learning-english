import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { CheckboxGroupField } from "./index";

interface Values {
    skills: string[];
}

function CheckboxForm({ onSubmit }: { onSubmit: (values: Values) => void }) {
    const { control, handleSubmit } = useForm<Values>({ defaultValues: { skills: [] } });
    return (
        <form noValidate onSubmit={handleSubmit(onSubmit)}>
            <CheckboxGroupField
                name="skills"
                control={control}
                label="Kỹ năng"
                required
                options={[
                    { value: "listen", label: "Nghe" },
                    { value: "speak", label: "Nói" },
                ]}
            />
            <button type="submit">Lưu</button>
        </form>
    );
}

function DisabledCheckboxGroup() {
    const { control } = useForm<Values>({ defaultValues: { skills: [] } });
    return (
        <CheckboxGroupField
            name="skills"
            control={control}
            label="Kỹ năng"
            options={[{ value: "listen", label: "Nghe", disabled: true }]}
        />
    );
}

describe("CheckboxGroupField", () => {
    it("stores selected values as an array", async () => {
        const onSubmit = jest.fn();
        render(<CheckboxForm onSubmit={onSubmit} />);

        fireEvent.click(screen.getByRole("checkbox", { name: "Nghe" }));
        fireEvent.click(screen.getByRole("checkbox", { name: "Nói" }));
        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        await waitFor(() =>
            expect(onSubmit).toHaveBeenCalledWith(
                { skills: ["listen", "speak"] },
                expect.anything(),
            ),
        );
    });

    it("validates the group and describes the error", async () => {
        render(<CheckboxForm onSubmit={jest.fn()} />);

        fireEvent.click(screen.getByRole("button", { name: "Lưu" }));

        expect(await screen.findByText("Kỹ năng là bắt buộc.")).toBeInTheDocument();
        expect(screen.getByRole("group", { name: "Kỹ năng *" })).toHaveAttribute(
            "aria-invalid",
            "true",
        );
    });

    it("respects disabled options and group state", () => {
        render(<DisabledCheckboxGroup />);

        expect(screen.getByRole("checkbox", { name: "Nghe" })).toBeDisabled();
    });
});
