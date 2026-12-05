import { FiBookOpen } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";
import type { IconType } from "react-icons";
import type { UserRole } from "./types";

export const NAME_MAX_LENGTH = 50;
export const DEFAULT_ROLE: UserRole = "teacher";

export interface RoleOption {
    value: UserRole;
    label: string;
    description: string;
    icon: IconType;
}

export const ROLE_OPTIONS: RoleOption[] = [
    {
        value: "teacher",
        label: "Giáo viên",
        description: "Soạn giáo án, tạo template bài tập và quản lý kho học liệu.",
        icon: FaGraduationCap,
    },
    {
        value: "student",
        label: "Học viên",
        description: "Xem kiến thức bài học và làm bài tập thực hành tương tác.",
        icon: FiBookOpen,
    },
];
