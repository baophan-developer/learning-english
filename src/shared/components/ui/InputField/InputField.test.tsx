import { fireEvent, render, screen } from "@testing-library/react";
import { InputField } from "./index";

describe("InputField", () => {
    it("renders a labeled input and forwards input properties", () => {
        render(
            <InputField
                label="Tên bài học"
                defaultValue="Từ vựng"
                placeholder="Nhập tên"
            />,
        );

        expect(screen.getByLabelText("Tên bài học")).toHaveValue("Từ vựng");
        expect(screen.getByPlaceholderText("Nhập tên")).toBeInTheDocument();
    });

    it("shows a required indicator and accessible error state", () => {
        render(<InputField label="Tiêu đề" required error="Vui lòng nhập tiêu đề." />);

        const input = screen.getByLabelText("Tiêu đề *");
        expect(input).toHaveAttribute("aria-invalid", "true");
        expect(input).toHaveAccessibleDescription("Vui lòng nhập tiêu đề.");
        expect(screen.getByText("Vui lòng nhập tiêu đề.")).toBeInTheDocument();
    });

    it("forwards changes and respects disabled state", () => {
        const onChange = jest.fn();
        render(<InputField label="Tìm kiếm" onChange={onChange} disabled />);

        const input = screen.getByLabelText("Tìm kiếm");
        expect(input).toBeDisabled();
        fireEvent.change(input, { target: { value: "bài học" } });
        expect(onChange).toHaveBeenCalled();
    });
});
