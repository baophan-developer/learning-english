import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tooltip } from "./index";

describe("Tooltip", () => {
    it("shows a labeled tooltip on keyboard focus and hides it on Escape", async () => {
        const user = userEvent.setup();
        render(
            <Tooltip label="Lưu thay đổi">
                <button type="button">Lưu</button>
            </Tooltip>,
        );

        const trigger = screen.getByRole("button", { name: "Lưu" });
        await user.tab();
        expect(trigger).toHaveFocus();
        expect(trigger).toHaveAttribute("aria-describedby");
        expect(screen.getByRole("tooltip")).toHaveTextContent("Lưu thay đổi");
        await user.keyboard("{Escape}");
        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

        await user.hover(trigger);
        expect(screen.getByRole("tooltip")).toBeInTheDocument();
    });
});
