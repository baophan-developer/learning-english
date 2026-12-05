import { useEffect, useRef } from "react";
import { useLocation, Outlet } from "react-router-dom";
import { AppFooter } from "./components/AppFooter";
import { AppHeader } from "./components/AppHeader";
import { SkipLink } from "./components/SkipLink";

export function MainLayout() {
    const location = useLocation();
    const mainRef = useRef<HTMLElement>(null);

    useEffect(() => {
        mainRef.current?.focus();
    }, [location.pathname]);

    return (
        <div className="flex min-h-screen flex-col bg-background text-on-background">
            <SkipLink />
            <AppHeader />
            <main
                id="main-content"
                ref={mainRef}
                tabIndex={-1}
                className="mx-auto w-full max-w-workspace flex-1 px-page-margin py-section outline-none"
            >
                <Outlet />
            </main>
            <AppFooter />
        </div>
    );
}
