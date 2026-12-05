import type { IconType } from "react-icons";
import { isAccessRule, type AccessRule } from "@/shared/access/types";

export interface RouteNav {
    label: string;
    icon: IconType;
    order: number;
}

export interface RouteHandle {
    title: string;
    nav?: RouteNav;
    access?: AccessRule;
    activeNav?: string;
}

export function isRouteHandle(value: unknown): value is RouteHandle {
    if (typeof value !== "object" || value === null) return false;
    const record = value as Record<string, unknown>;
    if (typeof record.title !== "string") return false;
    if (record.access !== undefined && !isAccessRule(record.access)) return false;
    if (record.activeNav !== undefined && typeof record.activeNav !== "string") {
        return false;
    }

    if (record.nav !== undefined) {
        if (typeof record.nav !== "object" || record.nav === null) return false;
        const nav = record.nav as Record<string, unknown>;
        if (
            typeof nav.label !== "string" ||
            typeof nav.order !== "number" ||
            typeof nav.icon !== "function"
        ) {
            return false;
        }
    }

    return true;
}
