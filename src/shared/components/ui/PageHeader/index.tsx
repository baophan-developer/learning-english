import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface PageHeaderProps extends Omit<
    ComponentPropsWithoutRef<"header">,
    "title"
> {
    title: string;
    description?: string;
    eyebrow?: string;
    actions?: ReactNode;
    headingLevel?: 1 | 2 | 3;
    headingId?: string;
    headingTabIndex?: number;
}

const headingTags = {
    1: "h1",
    2: "h2",
    3: "h3",
} as const;

export function PageHeader({
    actions,
    className,
    description,
    eyebrow,
    headingId,
    headingLevel = 1,
    headingTabIndex,
    title,
    ...headerProps
}: PageHeaderProps) {
    const Heading = headingTags[headingLevel];

    return (
        <header
            {...headerProps}
            className={cn(
                "flex flex-wrap items-end justify-between gap-gutter-md",
                className,
            )}
        >
            <div className="grid min-w-0 gap-gutter-xs">
                {eyebrow && <p className="text-label-md text-primary">{eyebrow}</p>}
                <Heading
                    id={headingId}
                    tabIndex={headingTabIndex}
                    className="font-serif text-headline-lg text-on-surface"
                >
                    {title}
                </Heading>
                {description && (
                    <p className="max-w-prose text-body-md text-on-surface-variant">
                        {description}
                    </p>
                )}
            </div>
            {actions && (
                <div className="flex flex-wrap items-center gap-gutter-sm">{actions}</div>
            )}
        </header>
    );
}
