import type { AccessRule, CurrentUser } from "./types";

export interface CanOptions {
    enabled: boolean;
}

export function can(
    user: CurrentUser | null,
    rule: AccessRule | undefined,
    { enabled }: CanOptions,
): boolean {
    if (!rule || !enabled) return true;
    if (!user) return false;

    const roleMatches =
        !rule.roles?.length ||
        (rule.mode === "all"
            ? rule.roles.every((role) => user.roles.includes(role))
            : rule.roles.some((role) => user.roles.includes(role)));

    const permissionMatches =
        !rule.permissions?.length ||
        (rule.mode === "any"
            ? rule.permissions.some((permission) => user.permissions.includes(permission))
            : rule.permissions.every((permission) =>
                  user.permissions.includes(permission),
              ));

    return roleMatches && permissionMatches;
}
