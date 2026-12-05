export type Role = "teacher" | "student" | "learner";

export type Permission =
    | "template:read"
    | "template:write"
    | "library:read"
    | "practice:use";

export interface AccessRule {
    roles?: Role[];
    permissions?: Permission[];
    mode?: "any" | "all";
}

export interface CurrentUser {
    id: string;
    name: string;
    roles: Role[];
    permissions: Permission[];
}

export function isAccessRule(value: unknown): value is AccessRule {
    if (typeof value !== "object" || value === null) return false;
    const record = value as Record<string, unknown>;
    const validRoles = ["teacher", "student", "learner"];
    const validPermissions = [
        "template:read",
        "template:write",
        "library:read",
        "practice:use",
    ];

    return (
        (record.mode === undefined || record.mode === "any" || record.mode === "all") &&
        (record.roles === undefined ||
            (Array.isArray(record.roles) &&
                record.roles.every((role: unknown) =>
                    validRoles.includes(String(role)),
                ))) &&
        (record.permissions === undefined ||
            (Array.isArray(record.permissions) &&
                record.permissions.every((permission: unknown) =>
                    validPermissions.includes(String(permission)),
                )))
    );
}
