import type { ComponentPropsWithoutRef } from "react";
import { FiChevronRight } from "react-icons/fi";
import { cn } from "@/shared/lib/cn";

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

export interface BreadcrumbProps extends Omit<
    ComponentPropsWithoutRef<"nav">,
    "children"
> {
    items: BreadcrumbItem[];
    label?: string;
}

export function Breadcrumb({
    className,
    items,
    label = "Điều hướng đường dẫn",
    ...navProps
}: BreadcrumbProps) {
    return (
        <nav {...navProps} aria-label={label} className={cn("min-w-0", className)}>
            <ol className="flex min-w-0 flex-wrap items-center gap-gutter-xs text-body-sm">
                {items.map((item, index) => {
                    const current = index === items.length - 1;
                    return (
                        <li
                            key={`${item.label}-${index}`}
                            className="inline-flex min-w-0 items-center gap-gutter-xs"
                        >
                            {index > 0 && (
                                <FiChevronRight
                                    aria-hidden="true"
                                    className="size-4 shrink-0 text-on-surface-variant"
                                />
                            )}
                            {current ? (
                                <span
                                    aria-current="page"
                                    className="truncate text-on-surface"
                                >
                                    {item.label}
                                </span>
                            ) : item.href ? (
                                <a
                                    href={item.href}
                                    className="truncate text-on-surface-variant hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <span className="truncate text-on-surface-variant">
                                    {item.label}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
