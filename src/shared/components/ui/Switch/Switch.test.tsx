import { fireEvent, render, screen } from "@testing-library/react";
import { Switch } from "./index";

describe("Switch", () => {
    it("renders a labeled switch and toggles its checked state", () => {
        const onChange = jest.fn();
        render(<Switch label="Cho phép gợi ý" onChange={onChange} />);

        const toggle = screen.getByRole("switch", { name: "Cho phép gợi ý" });
        fireEvent.click(toggle);

        expect(toggle).toBeChecked();
        expect(onChange).toHaveBeenCalled();
    });

    it("shows its description and validation state", () => {
        render(
            <Switch
                label="Công khai"
                description="Mọi người có thể xem."
                error="Bạn cần xác nhận."
            />,
        );

        const toggle = screen.getByRole("switch", { name: "Công khai" });
        expect(toggle).toHaveAttribute("aria-invalid", "true");
        expect(toggle).toHaveAccessibleDescription(
            "Mọi người có thể xem. Bạn cần xác nhận.",
        );
    });

    it("respects disabled state", () => {
        render(<Switch label="Đã xuất bản" disabled />);

        expect(screen.getByRole("switch", { name: "Đã xuất bản" })).toBeDisabled();
    });
});
