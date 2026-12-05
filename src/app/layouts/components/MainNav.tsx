import { Link, useLocation, useMatches } from "react-router-dom";
import { NAV_ROUTE_CONFIG } from "@/app/router/routeConfig";
import { useAccess } from "@/shared/access";
import { isRouteHandle, type RouteNav } from "@/app/router/types";

export interface MainNavProps {
    mobile?: boolean;
    onNavigate?: () => void;
}

interface NavigationItem {
    path: string;
    nav: RouteNav;
}

export function MainNav({ mobile = false, onNavigate }: MainNavProps) {
    const { can } = useAccess();
    const { pathname } = useLocation();
    const activeNavPath = [...useMatches()]
        .reverse()
        .map((match) => match.handle)
        .filter(isRouteHandle)
        .find((handle) => handle.activeNav)?.activeNav;
    const items: NavigationItem[] = NAV_ROUTE_CONFIG.flatMap(({ handle, path }) =>
        handle.nav && can(handle.access) ? [{ path, nav: handle.nav }] : [],
    ).sort((first, second) => first.nav.order - second.nav.order);

    return (
        <nav
            aria-label="Điều hướng chính"
            className={mobile ? "grid gap-gutter-xs" : "flex items-center gap-gutter-xs"}
        >
            {items.map(({ nav, path }) => {
                const Icon = nav.icon;
                const active = pathname === path || activeNavPath === path;
                return (
                    <Link
                        key={path}
                        to={path}
                        onClick={onNavigate}
                        aria-current={active ? "page" : undefined}
                        className={`inline-flex min-h-10 items-center gap-gutter-sm rounded-full px-gutter-md text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                            active
                                ? "bg-secondary-container text-primary"
                                : "text-on-surface hover:bg-surface-container-low"
                        } ${mobile ? "w-full" : ""}`}
                    >
                        <Icon aria-hidden="true" className="size-4" />
                        {nav.label}
                    </Link>
                );
            })}
        </nav>
    );
}
