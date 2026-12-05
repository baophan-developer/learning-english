import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useProfileStore } from "@/features/profile";
import { useToastStore } from "@/shared/components/ui";
import { UserMenu } from "./UserMenu";

const profile = {
    id: "profile-menu-test",
    name: "Nguyễn Văn An",
    role: "teacher" as const,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
};

describe("UserMenu", () => {
    beforeEach(() => {
        window.localStorage.clear();
        useProfileStore.setState({ profile, hasHydrated: true });
        useToastStore.getState().clearToasts();
    });

    it("edits and discards a profile, then opens a fresh form", async () => {
        const user = userEvent.setup();
        render(<UserMenu />);

        const opener = screen.getByRole("button", {
            name: "Chỉnh sửa hồ sơ: Nguyễn Văn An, Giáo viên",
        });
        await user.click(opener);
        const name = screen.getByRole("textbox", { name: /Tên người dùng/ });

        expect(name).toHaveValue("Nguyễn Văn An");
        expect(screen.getByRole("button", { name: "Lưu thay đổi" })).toBeDisabled();
        await user.clear(name);
        await user.type(name, "Tên chưa lưu");
        await user.click(screen.getByRole("button", { name: "Hủy" }));

        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(opener).toHaveFocus();
        await user.click(opener);
        expect(screen.getByRole("textbox", { name: /Tên người dùng/ })).toHaveValue(
            "Nguyễn Văn An",
        );

        const reopenedName = screen.getByRole("textbox", {
            name: /Tên người dùng/,
        });
        await user.clear(reopenedName);
        await user.type(reopenedName, "Phạm Bình");
        await user.click(screen.getByRole("button", { name: "Lưu thay đổi" }));

        await waitFor(() =>
            expect(
                screen.getByRole("button", {
                    name: "Chỉnh sửa hồ sơ: Phạm Bình, Giáo viên",
                }),
            ).toBeInTheDocument(),
        );
        expect(
            screen.getByRole("button", {
                name: "Chỉnh sửa hồ sơ: Phạm Bình, Giáo viên",
            }),
        ).toHaveFocus();
        expect(useProfileStore.getState().profile?.name).toBe("Phạm Bình");
        expect(useToastStore.getState().toasts[0]?.message).toBe("Đã cập nhật hồ sơ");
    });

    it.each(["Escape", "backdrop", "close button"] as const)(
        "discards changes when closed with %s",
        async (dismissal) => {
            const user = userEvent.setup();
            render(<UserMenu />);

            const opener = screen.getByRole("button", {
                name: "Chỉnh sửa hồ sơ: Nguyễn Văn An, Giáo viên",
            });
            await user.click(opener);
            const name = screen.getByRole("textbox", { name: /Tên người dùng/ });
            await user.clear(name);
            await user.type(name, "Tên chưa lưu");

            if (dismissal === "Escape") {
                fireEvent(
                    screen.getByRole("dialog"),
                    new Event("cancel", { cancelable: true }),
                );
            } else if (dismissal === "backdrop") {
                fireEvent.click(screen.getByRole("dialog"));
            } else {
                await user.click(screen.getByRole("button", { name: "Đóng" }));
            }

            await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
            expect(opener).toHaveFocus();
            await user.click(opener);
            expect(screen.getByRole("textbox", { name: /Tên người dùng/ })).toHaveValue(
                "Nguyễn Văn An",
            );
        },
    );

    it("shows a first-use profile form when no profile is available", async () => {
        const user = userEvent.setup();
        useProfileStore.setState({ profile: null, hasHydrated: true });
        render(<UserMenu />);

        const opener = screen.getByRole("button", {
            name: "Chỉnh sửa hồ sơ: Người dùng mới, Chưa chọn chức vụ",
        });
        expect(opener).toBeInTheDocument();
        await user.click(opener);
        expect(
            screen.getByRole("dialog", {
                name: "Chào mừng đến với Học Liệu Studio",
            }),
        ).toBeInTheDocument();
    });
});
