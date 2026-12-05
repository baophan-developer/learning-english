import { render, screen } from "@testing-library/react";
import { Divider } from "./index";

describe("Divider", () => {
    it("renders an accessible horizontal separator by default", () => {
        render(<Divider />);

        expect(screen.getByRole("separator")).toHaveAttribute(
            "aria-orientation",
            "horizontal",
        );
    });

    it("supports vertical orientation", () => {
        render(<Divider orientation="vertical" />);

        expect(screen.getByRole("separator")).toHaveAttribute(
            "aria-orientation",
            "vertical",
        );
    });
});
