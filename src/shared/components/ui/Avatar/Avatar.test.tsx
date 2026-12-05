import { render, screen } from "@testing-library/react";
import { Avatar } from "./index";

describe("Avatar", () => {
    it("hiển thị chữ viết tắt và ẩn trang trí khỏi cây truy cập", () => {
        const { container } = render(<Avatar initials="MT" />);
        expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
        expect(container).toHaveTextContent("MT");
    });

    it("có tên truy cập khi dùng độc lập", () => {
        render(<Avatar initials="NA" label="Ảnh đại diện Nguyễn An" />);
        expect(
            screen.getByRole("img", { name: "Ảnh đại diện Nguyễn An" }),
        ).toHaveTextContent("NA");
    });
});
