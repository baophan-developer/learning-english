import { render, screen } from "@testing-library/react";
import { Toolbar } from "./index";

describe("Toolbar", () => {
    it("provides an accessible horizontal toolbar container", () => {
        render(
            <Toolbar label="Định dạng bài học">
                <button type="button">Đậm</button>
                <button type="button">Nghiêng</button>
            </Toolbar>,
        );

        expect(
            screen.getByRole("toolbar", { name: "Định dạng bài học" }),
        ).toHaveAttribute("aria-orientation", "horizontal");
        expect(screen.getByRole("button", { name: "Đậm" })).toBeInTheDocument();
    });

    it("supports a vertical orientation", () => {
        render(
            <Toolbar label="Điều khiển dọc" orientation="vertical">
                <button type="button">Mở</button>
            </Toolbar>,
        );

        expect(screen.getByRole("toolbar", { name: "Điều khiển dọc" })).toHaveAttribute(
            "aria-orientation",
            "vertical",
        );
    });
});
