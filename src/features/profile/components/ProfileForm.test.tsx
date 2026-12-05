import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DEFAULT_ROLE, ROLE_OPTIONS } from "../constants";
import type { ProfileFormValues } from "../types";
import { ProfileForm } from "./ProfileForm";

describe("ProfileForm", () => {
    it("hiển thị mặc định không lỗi và giữ khoảng trắng trong lúc nhập", async () => {
        const user = userEvent.setup();
        render(
            <ProfileForm
                defaultValues={{ name: "", role: DEFAULT_ROLE }}
                onSubmit={jest.fn()}
                submitLabel="Bắt đầu sử dụng"
            />,
        );
        const name = screen.getByRole("textbox", { name: /Tên người dùng/ });

        expect(name).toHaveValue("");
        expect(screen.getByRole("radio", { name: /Giáo viên/ })).toBeChecked();
        expect(screen.queryByRole("alert")).toBeNull();
        await user.type(name, "Nguyen Van ");
        expect(name).toHaveValue("Nguyen Van ");
    });

    it("hiển thị lỗi sau blur, chuẩn hóa tên và gửi giá trị đã xác thực", async () => {
        const user = userEvent.setup();
        const onSubmit = jest.fn<void, [ProfileFormValues]>();
        render(
            <ProfileForm
                defaultValues={{ name: "", role: DEFAULT_ROLE }}
                onSubmit={onSubmit}
                submitLabel="Bắt đầu sử dụng"
            />,
        );
        const name = screen.getByRole("textbox", { name: /Tên người dùng/ });

        await user.click(screen.getByRole("button", { name: "Bắt đầu sử dụng" }));
        expect(
            await screen.findByText("Vui lòng nhập tên người dùng"),
        ).toBeInTheDocument();
        expect(name).toHaveFocus();

        await user.clear(name);
        await user.type(name, "  Minh   Thư  ");
        await user.tab();
        await waitFor(() => expect(name).toHaveValue("Minh Thư"));
        await user.click(screen.getByRole("button", { name: "Bắt đầu sử dụng" }));

        await waitFor(() =>
            expect(onSubmit.mock.calls[0]?.[0]).toEqual({
                name: "Minh Thư",
                role: "teacher",
            }),
        );
    });

    it("chọn chức vụ bằng bàn phím và khóa lưu khi hồ sơ chưa thay đổi", async () => {
        const user = userEvent.setup();
        const defaultValues = { name: "An Bình", role: DEFAULT_ROLE };
        render(
            <ProfileForm
                defaultValues={defaultValues}
                onSubmit={jest.fn()}
                submitLabel="Lưu thay đổi"
                onCancel={jest.fn()}
            />,
        );

        const submit = screen.getByRole("button", { name: "Lưu thay đổi" });
        expect(submit).toBeDisabled();
        const teacher = screen.getByRole("radio", { name: /Giáo viên/ });
        const student = screen.getByRole("radio", { name: /Học viên/ });
        teacher.focus();
        await user.keyboard("{ArrowDown}");
        expect(student).toBeChecked();
        await waitFor(() => expect(submit).toBeEnabled());
        expect(ROLE_OPTIONS.map((option) => option.value)).toEqual([
            "teacher",
            "student",
        ]);
    });
});
