import { fireEvent, render, screen } from "@testing-library/react";
import { Select } from "./index";

describe("Select", () => {
    it("renders labeled options and forwards the selected value", () => {
        const onChange = jest.fn();
        render(
            <Select label="Cấp độ" onChange={onChange} defaultValue="beginner">
                <option value="beginner">Cơ bản</option>
                <option value="advanced">Nâng cao</option>
            </Select>,
        );

        const select = screen.getByLabelText("Cấp độ");
        expect(select).toHaveValue("beginner");
        fireEvent.change(select, { target: { value: "advanced" } });
        expect(onChange).toHaveBeenCalled();
    });

    it("exposes a required field and its validation message", () => {
        render(
            <Select label="Chủ đề" required error="Hãy chọn chủ đề.">
                <option value="">Chọn chủ đề</option>
            </Select>,
        );

        expect(screen.getByLabelText("Chủ đề *")).toHaveAttribute("aria-invalid", "true");
        expect(screen.getByText("Hãy chọn chủ đề.")).toBeInTheDocument();
    });

    it("supports the disabled state", () => {
        render(
            <Select label="Dạng bài" disabled>
                <option value="grammar">Ngữ pháp</option>
            </Select>,
        );

        expect(screen.getByLabelText("Dạng bài")).toBeDisabled();
    });

    it("keeps a visually hidden label available to assistive technology", () => {
        render(
            <Select label="Kiểu đoạn" labelHidden>
                <option value="paragraph">Đoạn văn</option>
            </Select>,
        );

        expect(screen.getByLabelText("Kiểu đoạn")).toBeInTheDocument();
        expect(screen.getByText("Kiểu đoạn").closest("label")).toHaveClass("sr-only");
    });
});
