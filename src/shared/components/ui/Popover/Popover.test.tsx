import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "./index";

describe("Popover", () => {
    it("opens a labeled popover from its trigger", async () => {
        const user = userEvent.setup();
        render(
            <Popover trigger="Chi tiết" label="Thông tin bài học">
                <p>Được cập nhật hôm nay.</p>
            </Popover>,
        );

        const trigger = screen.getByRole("button", { name: "Chi tiết" });
        await user.click(trigger);

        expect(trigger).toHaveAttribute("aria-expanded", "true");
        expect(
            screen.getByRole("dialog", { name: "Thông tin bài học" }),
        ).toHaveTextContent("Được cập nhật hôm nay.");
    });

    it("closes on Escape and when clicking outside", async () => {
        const user = userEvent.setup();
        render(
            <>
                <Popover trigger="Chi tiết" label="Thông tin">
                    Nội dung.
                </Popover>
                <button type="button">Bên ngoài</button>
            </>,
        );

        await user.click(screen.getByRole("button", { name: "Chi tiết" }));
        fireEvent.keyDown(screen.getByRole("button", { name: "Chi tiết" }), {
            key: "Escape",
        });
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Chi tiết" }));
        fireEvent.pointerDown(document.body);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
});
