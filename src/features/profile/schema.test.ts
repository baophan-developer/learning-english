import { profileFormSchema, userProfileSchema } from "./schema";

describe("profile schemas", () => {
    it("chuẩn hóa tên và kiểm tra chức vụ", async () => {
        await expect(
            profileFormSchema.validate({ name: "  Minh   Thư  ", role: "teacher" }),
        ).resolves.toEqual({ name: "Minh Thư", role: "teacher" });
        await expect(
            profileFormSchema.validate({ name: "Tên", role: "unknown" }),
        ).rejects.toMatchObject({ message: "Vui lòng chọn chức vụ" });
    });

    it("bắt buộc tên và giới hạn độ dài sau chuẩn hóa", async () => {
        await expect(
            profileFormSchema.validate({ name: "  ", role: "teacher" }),
        ).rejects.toMatchObject({ message: "Vui lòng nhập tên người dùng" });
        await expect(
            profileFormSchema.validate({
                name: ` ${"a".repeat(50)} `,
                role: "teacher",
            }),
        ).resolves.toMatchObject({ name: "a".repeat(50) });
        await expect(
            profileFormSchema.validate({
                name: "a".repeat(51),
                role: "teacher",
            }),
        ).rejects.toMatchObject({ message: "Tên tối đa 50 ký tự" });
    });

    it("xác thực đầy đủ hồ sơ đã lưu", async () => {
        const valid = {
            id: "profile-id",
            name: "Bình An",
            role: "student",
            createdAt: "2026-01-01T00:00:00.000Z",
            updatedAt: "2026-01-02T00:00:00.000Z",
            unknown: "removed",
        };
        await expect(
            userProfileSchema.validate(valid, { stripUnknown: true }),
        ).resolves.toEqual({
            id: valid.id,
            name: valid.name,
            role: valid.role,
            createdAt: valid.createdAt,
            updatedAt: valid.updatedAt,
        });
        await expect(
            userProfileSchema.isValid({
                ...valid,
                role: "other",
            }),
        ).resolves.toBe(false);
    });
});
