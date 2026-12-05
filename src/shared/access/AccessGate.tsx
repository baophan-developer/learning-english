import type { ReactNode } from "react";
import { useAccess } from "./useAccess";
import type { AccessRule } from "./types";

export interface AccessGateProps {
    rule?: AccessRule;
    fallback?: ReactNode;
    children: ReactNode;
}

export function AccessGate({ children, fallback = null, rule }: AccessGateProps) {
    const { can } = useAccess();
    return can(rule) ? children : fallback;
}
