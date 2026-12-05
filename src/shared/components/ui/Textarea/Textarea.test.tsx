import { fireEvent, render, screen } from "@testing-library/react";
import { Textarea } from "./index";

describe("Textarea", () => {
    it("renders an accessible, auto-sizing textarea with its initial count", () => {
        render(<Textarea label="Kiến thức" maxLength={80} defaultValue="Hello" />);

        expect(screen.getByLabelText("Kiến thức")).toHaveValue("Hello");
        expect(screen.getByText("5 / 80 ký tự")).toBeInTheDocument();
    });

    it("updates the character count and displays an error accessibly", () => {
        render(<Textarea label="Ghi chú" maxLength={40} error="Nội dung quá ngắn." />);
        const textarea = screen.getByLabelText("Ghi chú");

        fireEvent.change(textarea, { target: { value: "Mẫu" } });
        expect(screen.getByText("3 / 40 ký tự")).toBeInTheDocument();
        expect(textarea).toHaveAttribute("aria-invalid", "true");
        expect(textarea).toHaveAccessibleDescription("Nội dung quá ngắn. 3 / 40 ký tự");
    });

    it("forwards disabled state and input changes", () => {
        const onChange = jest.fn();
        render(<Textarea label="Mô tả" disabled onChange={onChange} />);

        const textarea = screen.getByLabelText("Mô tả");
        expect(textarea).toBeDisabled();
        fireEvent.change(textarea, { target: { value: "Mô tả mới" } });
        expect(onChange).toHaveBeenCalled();
    });
});
