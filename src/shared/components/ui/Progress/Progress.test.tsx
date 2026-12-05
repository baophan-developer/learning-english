import { render, screen } from "@testing-library/react";
import { Progress } from "./index";

describe("Progress", () => {
    it("announces lesson completion and displays the percentage", () => {
        render(<Progress label="Tiến độ bài học" value={7} max={10} showValue />);

        expect(
            screen.getByRole("progressbar", { name: "Tiến độ bài học" }),
        ).toHaveAttribute("value", "7");
        expect(screen.getByText("70%")).toBeInTheDocument();
    });

    it("supports an indeterminate state and clamps values to the maximum", () => {
        const { rerender } = render(<Progress label="Đang xử lý" />);
        expect(
            screen.getByRole("progressbar", { name: "Đang xử lý" }),
        ).not.toHaveAttribute("value");

        rerender(<Progress label="Đã hoàn thành" value={120} max={100} />);
        expect(
            screen.getByRole("progressbar", { name: "Đã hoàn thành" }),
        ).toHaveAttribute("value", "100");
    });
});
