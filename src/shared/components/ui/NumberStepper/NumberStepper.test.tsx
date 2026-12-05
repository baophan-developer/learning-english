import { fireEvent, render, screen } from "@testing-library/react";
import { NumberStepper } from "./index";

describe("NumberStepper", () => {
    it("renders the current value and increments by the configured step", () => {
        const onValueChange = jest.fn();
        render(
            <NumberStepper
                label="Điểm"
                defaultValue={2}
                step={0.5}
                onValueChange={onValueChange}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Tăng Điểm" }));
        expect(onValueChange).toHaveBeenCalledWith(2.5);
        expect(screen.getByLabelText("Điểm")).toHaveValue(2.5);
    });

    it("clamps changes to the min and max and shows errors", () => {
        const onValueChange = jest.fn();
        render(
            <NumberStepper
                label="Điểm"
                defaultValue={2}
                min={1}
                max={3}
                onValueChange={onValueChange}
                error="Điểm chưa hợp lệ."
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Tăng Điểm" }));
        fireEvent.click(screen.getByRole("button", { name: "Tăng Điểm" }));
        expect(onValueChange).toHaveBeenNthCalledWith(1, 3);
        expect(screen.getByRole("button", { name: "Tăng Điểm" })).toBeDisabled();
        expect(screen.getByLabelText("Điểm")).toHaveAttribute("aria-invalid", "true");
    });

    it("supports controlled input and disabled state", () => {
        const onValueChange = jest.fn();
        render(
            <NumberStepper
                label="Số câu"
                value={4}
                onValueChange={onValueChange}
                disabled
            />,
        );

        expect(screen.getByLabelText("Số câu")).toHaveValue(4);
        expect(screen.getByRole("button", { name: "Tăng Số câu" })).toBeDisabled();
    });
});
