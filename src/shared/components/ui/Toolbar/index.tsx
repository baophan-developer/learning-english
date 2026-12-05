import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface ToolbarProps extends Omit<
    ComponentPropsWithoutRef<"div">,
    "children" | "role"
> {
    label: string;
    children: ReactNode;
    orientation?: "horizontal" | "vertical";
}

const orientationClasses: Record<NonNullable<ToolbarProps["orientation"]>, string> = {
    horizontal: "flex w-full min-w-0 flex-wrap items-center gap-gutter-xs",
    vertical: "grid justify-items-start gap-gutter-xs",
};

export function Toolbar({
    children,
    className,
    label,
    orientation = "horizontal",
    ...divProps
}: ToolbarProps) {
    return (
        <div
            {...divProps}
            role="toolbar"
            aria-label={label}
            aria-orientation={orientation}
            className={cn(orientationClasses[orientation], className)}
        >
            {children}
        </div>
    );
}
