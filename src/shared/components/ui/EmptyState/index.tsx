import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { FiInbox } from "react-icons/fi";
import type { IconType } from "react-icons";
import { cn } from "@/shared/lib/cn";

export interface EmptyStateProps extends Omit<
    ComponentPropsWithoutRef<"section">,
    "title"
> {
    title: string;
    description?: string;
    icon?: IconType;
    action?: ReactNode;
}

export function EmptyState({
    action,
    className,
    description,
    icon: Icon = FiInbox,
    title,
    ...sectionProps
}: EmptyStateProps) {
    return (
        <section
            {...sectionProps}
            className={cn(
                "grid justify-items-center gap-gutter-md rounded-lg border border-dashed border-outline-variant bg-surface-container-lowest p-gutter-xl text-center",
                className,
            )}
        >
            <Icon aria-hidden="true" className="size-10 text-on-surface-variant" />
            <div className="grid gap-gutter-xs">
                <h2 className="font-serif text-headline-md text-on-surface">{title}</h2>
                {description && (
                    <p className="max-w-prose text-body-md text-on-surface-variant">
                        {description}
                    </p>
                )}
            </div>
            {action}
        </section>
    );
}
