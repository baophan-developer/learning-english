import { ACCESS_CONTROL_ENABLED } from "./config";
import { can } from "./can";
import { useAccessStore } from "./useAccessStore";
import type { AccessRule, Role } from "./types";

export interface UseAccessResult {
    enabled: boolean;
    user: ReturnType<typeof useAccessStore.getState>["currentUser"];
    can: (rule?: AccessRule) => boolean;
    hasRole: (role: Role) => boolean;
}

export function useAccess(): UseAccessResult {
    const user = useAccessStore((state) => state.currentUser);

    return {
        enabled: ACCESS_CONTROL_ENABLED,
        user,
        can: (rule) => can(user, rule, { enabled: ACCESS_CONTROL_ENABLED }),
        hasRole: (role) =>
            can(user, { roles: [role] }, { enabled: ACCESS_CONTROL_ENABLED }),
    };
}
