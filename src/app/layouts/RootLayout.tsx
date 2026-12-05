import { Outlet, ScrollRestoration, useMatches } from "react-router-dom";
import { APP_INFO } from "@/app/config/appInfo";
import { isRouteHandle } from "@/app/router/types";
import { NavigationProgress, PageLoader } from "@/shared/components/ui";
import { ProfileGate } from "@/features/profile";
import { useDocumentTitle } from "@/shared/hooks/useDocumentTitle";

export function RootLayout() {
    const matches = useMatches();
    const currentMatch = [...matches]
        .reverse()
        .find((match) => isRouteHandle(match.handle));
    const currentHandle =
        currentMatch && isRouteHandle(currentMatch.handle)
            ? currentMatch.handle
            : undefined;
    const routeDocumentTitle = getRouteDocumentTitle(currentMatch?.data);

    useDocumentTitle(
        routeDocumentTitle
            ? `${routeDocumentTitle} | ${APP_INFO.name}`
            : currentHandle
              ? `${currentHandle.title} | ${APP_INFO.name}`
              : APP_INFO.name,
    );

    return (
        <>
            <NavigationProgress />
            <ScrollRestoration />
            <Outlet />
            <ProfileGate />
        </>
    );
}

function getRouteDocumentTitle(data: unknown): string | undefined {
    if (
        typeof data === "object" &&
        data !== null &&
        "documentTitle" in data &&
        typeof data.documentTitle === "string"
    ) {
        return data.documentTitle;
    }
    return undefined;
}

export { PageLoader };
