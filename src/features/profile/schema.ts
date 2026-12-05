import * as yup from "yup";
import { NAME_MAX_LENGTH, ROLE_OPTIONS } from "./constants";
import { normalizeName } from "./lib/normalizeName";
import type { ProfileFormValues, UserProfile, UserRole } from "./types";

const userRoleSchema = yup
    .mixed<UserRole>()
    .oneOf(
        ROLE_OPTIONS.map((option) => option.value),
        "Vui lòng chọn chức vụ",
    )
    .required("Vui lòng chọn chức vụ");

const normalizedNameSchema = yup
    .string()
    .transform((value: unknown) =>
        typeof value === "string" ? normalizeName(value) : value,
    )
    .required("Vui lòng nhập tên người dùng")
    .max(NAME_MAX_LENGTH, "Tên tối đa 50 ký tự");

export const profileFormSchema: yup.ObjectSchema<ProfileFormValues> = yup
    .object({
        name: normalizedNameSchema,
        role: userRoleSchema,
    })
    .required();

export const userProfileSchema: yup.ObjectSchema<UserProfile> = yup
    .object({
        id: yup.string().trim().required("Mã hồ sơ không hợp lệ"),
        name: normalizedNameSchema,
        role: userRoleSchema,
        createdAt: yup
            .string()
            .required("Thời gian tạo hồ sơ không hợp lệ")
            .test("iso-date", "Thời gian tạo hồ sơ không hợp lệ", isIsoDate),
        updatedAt: yup
            .string()
            .required("Thời gian cập nhật hồ sơ không hợp lệ")
            .test("iso-date", "Thời gian cập nhật hồ sơ không hợp lệ", isIsoDate),
    })
    .required();

function isIsoDate(value: string | undefined): boolean {
    if (!value) return false;
    const date = new Date(value);
    return Number.isFinite(date.getTime()) && date.toISOString() === value;
}
