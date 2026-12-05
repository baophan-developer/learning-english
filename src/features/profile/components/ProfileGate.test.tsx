import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useProfileStore } from "../store/useProfileStore";
import { useToastStore } from "@/shared/components/ui";
import { ProfileGate } from "./ProfileGate";

describe("ProfileGate", () => {
    beforeEach(() => {
        window.localStorage.clear();
        useProfileStore.setState({ profile: null, hasHydrated: false });
        useToastStore.getState().clearToasts();
    });

    it("gates the app until a profile is saved and focuses the main content", async () => {
        const user = userEvent.setup();
        const main = document.createElement("main");
        main.id = "main-content";
        main.tabIndex = -1;
        document.body.append(main);

        render(<ProfileGate />);

        const dialog = await screen.findByRole("dialog", {
            name: "Chào mừng đến với Học Liệu Studio",
        });
        const name = screen.getByRole("textbox", { name: /Tên người dùng/ });

        expect(dialog).toHaveAttribute("aria-modal", "true");
        expect(
            screen.getByText(
                "Nhập tên hiển thị và chọn chức vụ của bạn để cá nhân hóa không gian làm việc.",
            ),
        ).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Đóng" })).toBeNull();
        await waitFor(() => expect(name).toHaveFocus());

        fireEvent(dialog, new Event("cancel", { cancelable: true }));
        fireEvent.click(dialog);
        expect(screen.getByRole("dialog")).toBeInTheDocument();

        await user.type(name, "Linh Đào");
        await user.click(screen.getByRole("button", { name: "Bắt đầu sử dụng" }));

        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        await waitFor(() => expect(main).toHaveFocus());
        expect(useProfileStore.getState().profile?.name).toBe("Linh Đào");
        expect(useToastStore.getState().toasts[0]?.message).toBe("Xin chào, Linh Đào!");

        main.remove();
    });
});
