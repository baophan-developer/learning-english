import { fireEvent, render, screen } from "@testing-library/react";
import { Checkbox } from "./index";

describe("Checkbox", () => {
    it("renders an accessible checkbox and toggles its checked state", () => {
        const onChange = jest.fn();
        render(<Checkbox label="Lưu bản nháp" onChange={onChange} />);

        const checkbox = screen.getByRole("checkbox", { name: "Lưu bản nháp" });
        fireEvent.click(checkbox);

        expect(checkbox).toBeChecked();
        expect(onChange).toHaveBeenCalled();
    });

    it("shows a required indicator, description and accessible error", () => {
        render(
            <Checkbox
                label="Tôi đồng ý"
                required
                description="Vui lòng xác nhận."
                error="Bạn cần đồng ý để tiếp tục."
            />,
        );

        const checkbox = screen.getByRole("checkbox", { name: "Tôi đồng ý *" });
        expect(checkbox).toHaveAttribute("aria-invalid", "true");
        expect(checkbox).toHaveAccessibleDescription(
            "Vui lòng xác nhận. Bạn cần đồng ý để tiếp tục.",
        );
    });

    it("supports disabled state", () => {
        render(<Checkbox label="Đã hoàn thành" disabled />);

        expect(screen.getByRole("checkbox", { name: "Đã hoàn thành" })).toBeDisabled();
    });
});
