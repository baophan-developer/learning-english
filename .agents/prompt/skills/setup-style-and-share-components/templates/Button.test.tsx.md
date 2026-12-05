```tsx
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
    it("hiển thị nội dung và gọi onClick khi bấm", async () => {
        const onClick = vi.fn();
        render(<Button onClick={onClick}>Lưu template</Button>);
        await userEvent.click(screen.getByRole("button", { name: "Lưu template" }));
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("không gọi onClick khi bị vô hiệu hóa", async () => {
        const onClick = vi.fn();
        render(
            <Button disabled onClick={onClick}>
                Lưu
            </Button>,
        );
        await userEvent.click(screen.getByRole("button", { name: "Lưu" }));
        expect(onClick).not.toHaveBeenCalled();
    });

    it("khi đang tải: bị vô hiệu hóa và báo aria-busy", () => {
        render(<Button loading>Lưu</Button>);
        const btn = screen.getByRole("button", { name: "Lưu" });
        expect(btn).toBeDisabled();
        expect(btn).toHaveAttribute("aria-busy", "true");
    });

    it('mặc định type="button" để không submit form ngoài ý muốn', () => {
        render(<Button>Hủy</Button>);
        expect(screen.getByRole("button", { name: "Hủy" })).toHaveAttribute(
            "type",
            "button",
        );
    });

    it("kích hoạt được bằng bàn phím", async () => {
        const onClick = vi.fn();
        render(<Button onClick={onClick}>Thêm câu hỏi</Button>);
        await userEvent.tab();
        await userEvent.keyboard("{Enter}");
        expect(onClick).toHaveBeenCalledTimes(1);
    });
});
```
