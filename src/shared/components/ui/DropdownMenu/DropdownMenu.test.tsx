import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DropdownMenu } from "./index";

describe("DropdownMenu", () => {
    it("opens from its accessible trigger and runs the selected action", async () => {
        const user = userEvent.setup();
        const onSelect = jest.fn();
        render(
            <DropdownMenu
                items={[
                    { label: "Sửa bài học", onSelect },
                    { label: "Xóa bài học", onSelect: jest.fn(), destructive: true },
                ]}
            />,
        );

        const trigger = screen.getByRole("button", { name: "Tùy chọn" });
        expect(trigger).toHaveAttribute("aria-expanded", "false");
        await user.click(trigger);
        expect(trigger).toHaveAttribute("aria-expanded", "true");
        await user.click(screen.getByRole("menuitem", { name: "Sửa bài học" }));

        expect(onSelect).toHaveBeenCalledTimes(1);
        expect(trigger).toHaveAttribute("aria-expanded", "false");
    });

    it("supports arrow navigation and closes with Escape, restoring focus", async () => {
        const user = userEvent.setup();
        render(
            <DropdownMenu
                items={[
                    { label: "Sửa", onSelect: jest.fn() },
                    { label: "Xóa", onSelect: jest.fn() },
                ]}
            />,
        );

        const trigger = screen.getByRole("button", { name: "Tùy chọn" });
        await user.keyboard("{Tab}");
        await user.keyboard("{ArrowDown}");
        expect(screen.getByRole("menuitem", { name: "Sửa" })).toHaveFocus();
        fireEvent.keyDown(screen.getByRole("menuitem", { name: "Sửa" }), {
            key: "ArrowDown",
        });
        expect(screen.getByRole("menuitem", { name: "Xóa" })).toHaveFocus();
        fireEvent.keyDown(screen.getByRole("menuitem", { name: "Xóa" }), {
            key: "Escape",
        });

        expect(trigger).toHaveFocus();
        expect(trigger).toHaveAttribute("aria-expanded", "false");
    });

    it("closes when the user clicks outside the menu", async () => {
        const user = userEvent.setup();
        render(
            <>
                <DropdownMenu items={[{ label: "Sửa", onSelect: jest.fn() }]} />
                <button type="button">Bên ngoài</button>
            </>,
        );

        await user.click(screen.getByRole("button", { name: "Tùy chọn" }));
        await user.click(screen.getByRole("button", { name: "Bên ngoài" }));

        expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
});
