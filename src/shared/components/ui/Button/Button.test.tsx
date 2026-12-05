import { fireEvent, render, screen } from "@testing-library/react";
import { Button } from "./index";

describe("Button", () => {
    it("renders a button with a safe default type and forwards clicks", () => {
        const onClick = jest.fn();
        render(<Button onClick={onClick}>Lưu bài học</Button>);

        const button = screen.getByRole("button", { name: "Lưu bài học" });
        expect(button).toHaveAttribute("type", "button");
        fireEvent.click(button);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("supports dangerous, transparent, and submit variants", () => {
        render(
            <>
                <Button variant="danger">Xóa bài học</Button>
                <Button variant="transparent">Tùy chọn</Button>
                <Button type="submit">Gửi biểu mẫu</Button>
            </>,
        );

        expect(screen.getByRole("button", { name: "Xóa bài học" })).toBeEnabled();
        expect(screen.getByRole("button", { name: "Tùy chọn" })).toBeEnabled();
        expect(screen.getByRole("button", { name: "Gửi biểu mẫu" })).toHaveAttribute(
            "type",
            "submit",
        );
    });

    it("disables the button and announces its loading state", () => {
        render(<Button loading>Đang lưu</Button>);

        const button = screen.getByRole("button", { name: "Đang lưu" });
        expect(button).toBeDisabled();
        expect(button).toHaveAttribute("aria-busy", "true");
    });
});
