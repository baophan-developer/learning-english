import type { IconType } from "react-icons";
import { cn } from "@/shared/lib/cn";

export interface SidebarNavItem {
    label: string;
    href: string;
    icon?: IconType;
}

export interface SidebarNavProps {
    items: SidebarNavItem[];
    activeHref?: string;
    label?: string;
    className?: string;
}

export function SidebarNav({
    activeHref,
    className,
    items,
    label = "Điều hướng chính",
}: SidebarNavProps) {
    return (
        <nav aria-label={label} className={cn("w-full", className)}>
            <ul className="grid gap-gutter-xs">
                {items.map(({ href, icon: Icon, label: itemLabel }) => {
                    const active = href === activeHref;
                    return (
                        <li key={href}>
                            <a
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "flex min-h-10 items-center gap-gutter-sm rounded-default px-gutter-md text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                                    active &&
                                        "bg-secondary-container text-on-secondary-container",
                                )}
                            >
                                {Icon && (
                                    <Icon
                                        aria-hidden="true"
                                        className="size-5 shrink-0"
                                    />
                                )}
                                <span>{itemLabel}</span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
