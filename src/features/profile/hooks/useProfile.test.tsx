import { act, renderHook } from "@testing-library/react";
import { useProfileStore } from "../store/useProfileStore";
import { useProfile } from "./useProfile";

describe("useProfile", () => {
    beforeEach(() => {
        useProfileStore.setState({ profile: null, hasHydrated: false });
    });

    it("chọn lát cắt hồ sơ, trạng thái sẵn sàng và dữ liệu hiển thị", () => {
        const { result } = renderHook(() => useProfile());
        expect(result.current.isReady).toBe(false);
        expect(result.current.initials).toBe("?");

        act(() => {
            useProfileStore.getState().saveProfile({
                name: "Minh Thư",
                role: "teacher",
            });
            useProfileStore.getState().setHasHydrated();
        });

        expect(result.current).toMatchObject({
            isReady: true,
            initials: "MT",
            roleLabel: "Giáo viên",
            profile: { name: "Minh Thư", role: "teacher" },
        });
    });
});
