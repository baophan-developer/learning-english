import { storage } from "@/shared/lib/storage";
import { useProfileStore } from "./useProfileStore";

describe("useProfileStore", () => {
    beforeEach(() => {
        storage.removeItem("english-lesson-profile");
        useProfileStore.setState({
            profile: null,
            hasHydrated: false,
        });
    });

    afterEach(() => {
        storage.removeItem("english-lesson-profile");
        useProfileStore.setState({
            profile: null,
            hasHydrated: false,
        });
    });

    it("tạo hồ sơ mới và giữ mã cùng thời điểm tạo khi cập nhật", () => {
        const store = useProfileStore.getState();
        expect(store.saveProfile({ name: "  Minh Thư ", role: "teacher" })).toEqual({
            ok: true,
        });
        const created = useProfileStore.getState().profile;
        expect(created).toMatchObject({
            id: expect.any(String),
            name: "Minh Thư",
            role: "teacher",
            createdAt: expect.any(String),
            updatedAt: expect.any(String),
        });

        useProfileStore.getState().saveProfile({ name: "Bình An", role: "student" });
        expect(useProfileStore.getState().profile).toMatchObject({
            id: created?.id,
            createdAt: created?.createdAt,
            name: "Bình An",
            role: "student",
        });
    });

    it("khôi phục hồ sơ hợp lệ và bỏ qua dữ liệu hỏng hoặc không đủ trường", async () => {
        const profile = {
            id: "persisted",
            name: "Người dùng",
            role: "teacher",
            createdAt: "2026-01-01T00:00:00.000Z",
            updatedAt: "2026-01-02T00:00:00.000Z",
        };
        storage.setItem(
            "english-lesson-profile",
            JSON.stringify({ state: { profile }, version: 1 }),
        );

        await useProfileStore.persist.rehydrate();
        expect(useProfileStore.getState()).toMatchObject({
            profile,
            hasHydrated: true,
        });

        storage.setItem(
            "english-lesson-profile",
            JSON.stringify({
                state: { profile: { ...profile, role: "stranger" } },
                version: 1,
            }),
        );
        await useProfileStore.persist.rehydrate();
        expect(useProfileStore.getState().profile).toBeNull();

        storage.setItem("english-lesson-profile", "{bad json");
        await useProfileStore.persist.rehydrate();
        expect(useProfileStore.getState().profile).toBeNull();
        expect(useProfileStore.getState().hasHydrated).toBe(true);
    });

    it("giữ hồ sơ trong bộ nhớ và báo lỗi khi ghi storage thất bại", () => {
        const write = jest.spyOn(storage, "setItem").mockImplementation(() => {
            throw new DOMException("Storage full", "QuotaExceededError");
        });

        expect(
            useProfileStore.getState().saveProfile({
                name: "Bình An",
                role: "student",
            }),
        ).toEqual({ ok: false });
        expect(useProfileStore.getState().profile?.name).toBe("Bình An");
        write.mockRestore();
    });
});
