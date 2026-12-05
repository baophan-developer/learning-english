export type UserRole = "teacher" | "student";

export interface UserProfile {
    id: string;
    name: string;
    role: UserRole;
    createdAt: string;
    updatedAt: string;
}

export interface ProfileFormValues {
    name: string;
    role: UserRole;
}
