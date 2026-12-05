import type { ReactNode } from "react";
import { AppErrorBoundary } from "./AppErrorBoundary";
import { ProfileAccessBridge } from "./ProfileAccessBridge";

export interface AppProvidersProps {
    children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    return (
        <AppErrorBoundary>
            <ProfileAccessBridge />
            {children}
        </AppErrorBoundary>
    );
}
