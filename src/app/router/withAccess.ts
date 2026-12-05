import type { LoaderFunctionArgs, RouteObject } from "react-router-dom";
import { ACCESS_CONTROL_ENABLED } from "@/shared/access/config";
import { can } from "@/shared/access/can";
import { useAccessStore } from "@/shared/access/useAccessStore";
import type { AccessRule } from "@/shared/access/types";
import { isRouteHandle } from "./types";

function onUnauthenticated(): never {
    // TODO: Redirect to sign-in when authentication is implemented.
    throw new Response(null, { status: 403 });
}

export function withAccess(rule: AccessRule, route: RouteObject): RouteObject {
    const originalLoader =
        "loader" in route && typeof route.loader === "function"
            ? route.loader
            : undefined;
    const originalHandle = "handle" in route ? route.handle : undefined;
    const handle = isRouteHandle(originalHandle)
        ? { ...originalHandle, access: rule }
        : { title: "", access: rule };

    return {
        ...route,
        handle,
        loader: async (args: LoaderFunctionArgs) => {
            const user = useAccessStore.getState().currentUser;
            if (!can(user, rule, { enabled: ACCESS_CONTROL_ENABLED })) {
                if (!user) onUnauthenticated();
                throw new Response(null, { status: 403 });
            }
            return originalLoader ? originalLoader(args) : null;
        },
    };
}
