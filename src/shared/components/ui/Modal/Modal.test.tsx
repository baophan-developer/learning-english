import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { Modal } from "./index";

function ModalHarness({ onDelete }: { onDelete: () => void }) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <button type="button" onClick={() => setOpen(true)}>
                Mở cửa sổ
            </button>
            <Modal
                open={open}
                onClose={() => setOpen(false)}
                title="Xác nhận xóa"
                description="Xóa bài học demo? Thao tác này không thể hoàn tác."
                confirm={{ label: "Xóa bài học", onConfirm: onDelete, destructive: true }}
            >
                Xóa “Bài học demo”? Thao tác này không thể hoàn tác.
            </Modal>
        </>
    );
}

describe("Modal", () => {
    it("opens as an accessible native dialog and locks background scrolling", async () => {
        const user = userEvent.setup();
        render(<ModalHarness onDelete={jest.fn()} />);

        await user.click(screen.getByRole("button", { name: "Mở cửa sổ" }));
        const dialog = screen.getByRole("dialog", { name: "Xác nhận xóa" });

        expect(dialog).toHaveAttribute("open");
        expect(dialog).toHaveAttribute("aria-modal", "true");
        expect(dialog).toHaveAccessibleDescription(
            "Xóa bài học demo? Thao tác này không thể hoàn tác.",
        );
        expect(document.body.style.overflow).toBe("hidden");
    });

    it("confirms deletion and returns focus to the opener", async () => {
        const user = userEvent.setup();
        const onDelete = jest.fn();
        render(<ModalHarness onDelete={onDelete} />);

        const opener = screen.getByRole("button", { name: "Mở cửa sổ" });
        await user.click(opener);
        await user.click(screen.getByRole("button", { name: "Xóa bài học" }));

        expect(onDelete).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
        expect(opener).toHaveFocus();
        expect(document.body.style.overflow).toBe("");
    });

    it("closes on Escape and backdrop interaction", async () => {
        const user = userEvent.setup();
        render(<ModalHarness onDelete={jest.fn()} />);
        await user.click(screen.getByRole("button", { name: "Mở cửa sổ" }));
        const dialog = screen.getByRole("dialog");

        fireEvent(dialog, new Event("cancel", { cancelable: true }));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "Mở cửa sổ" }));
        fireEvent.click(screen.getByRole("dialog"));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("keeps the dialog open when closing is disabled", async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(
            <Modal open onClose={onClose} title="Đang import" closeDisabled>
                Đang xử lý
            </Modal>,
        );

        expect(screen.getByRole("button", { name: "Đóng cửa sổ" })).toBeDisabled();
        fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
        await user.click(screen.getByRole("dialog"));
        expect(onClose).not.toHaveBeenCalled();
        expect(screen.getByRole("dialog")).toHaveAttribute("open");
    });

    it("hides the close button and blocks dismissal when not dismissible", async () => {
        const user = userEvent.setup();
        const onClose = jest.fn();
        render(
            <Modal open onClose={onClose} title="Chào mừng" dismissible={false}>
                Nội dung
            </Modal>,
        );

        expect(screen.queryByRole("button", { name: "Đóng cửa sổ" })).toBeNull();
        fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
        await user.click(screen.getByRole("dialog"));
        expect(onClose).not.toHaveBeenCalled();
        expect(screen.getByRole("dialog")).toHaveAttribute("open");
    });
});
