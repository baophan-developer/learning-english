import { can } from "./can";
import type { CurrentUser } from "./types";

const user: CurrentUser = {
    id: "teacher-1",
    name: "Giáo viên",
    roles: ["teacher"],
    permissions: ["template:read", "library:read"],
};

describe("can", () => {
    it("cho phép khi không có quy tắc hoặc kiểm soát đang tắt", () => {
        expect(can(null, undefined, { enabled: true })).toBe(true);
        expect(can(null, { roles: ["teacher"] }, { enabled: false })).toBe(true);
    });

    it("từ chối người dùng chưa đăng nhập khi kiểm soát được bật", () => {
        expect(can(null, { permissions: ["library:read"] }, { enabled: true })).toBe(
            false,
        );
    });

    it("áp dụng chế độ any cho vai trò và all cho quyền theo mặc định", () => {
        expect(
            can(
                user,
                { roles: ["teacher", "learner"], permissions: ["library:read"] },
                { enabled: true },
            ),
        ).toBe(true);
        expect(
            can(
                user,
                {
                    permissions: ["template:read", "template:write"],
                    mode: "any",
                },
                { enabled: true },
            ),
        ).toBe(true);
        expect(
            can(
                user,
                {
                    permissions: ["template:read", "template:write"],
                    mode: "all",
                },
                { enabled: true },
            ),
        ).toBe(false);
    });
});
