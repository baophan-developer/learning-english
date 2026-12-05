import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Drawer } from "./index";

function DrawerHarness() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}>
                Mở ngăn
            </button>
            <Drawer
                open={open}
                onClose={() => setOpen(false)}
                title="Bộ lọc bài học"
                description="Chọn điều kiện lọc."
                side="right"
            >
                <button type="button">Chỉ bài đã lưu</button>
            </Drawer>
        </>
    );
}

describe("Drawer", () => {
    it("opens an accessible modal drawer with its content", async () => {
        const user = userEvent.setup();
        render(<DrawerHarness />);

        await user.click(screen.getByRole("button", { name: "Mở ngăn" }));

        expect(screen.getByRole("dialog", { name: "Bộ lọc bài học" })).toHaveAttribute(
            "open",
        );
        expect(
            screen.getByRole("button", { name: "Chỉ bài đã lưu" }),
        ).toBeInTheDocument();
        expect(document.body.style.overflow).toBe("hidden");
    });

    it("closes on Escape and releases the scroll lock", async () => {
        const user = userEvent.setup();
        render(<DrawerHarness />);

        await user.click(screen.getByRole("button", { name: "Mở ngăn" }));
        fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));

        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        expect(document.body.style.overflow).toBe("");
    });
});
