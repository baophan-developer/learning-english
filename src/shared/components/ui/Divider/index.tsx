import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/shared/lib/cn";

export interface DividerProps extends Omit<ComponentPropsWithoutRef<"div">, "role"> {
    orientation?: "horizontal" | "vertical";
}

const orientationClasses: Record<NonNullable<DividerProps["orientation"]>, string> = {
    horizontal: "w-full border-t",
    vertical: "h-full self-stretch border-l",
};

export function Divider({
    className,
    orientation = "horizontal",
    ...divProps
}: DividerProps) {
    return (
        <div
            {...divProps}
            role="separator"
            aria-orientation={orientation}
            className={cn(
                "border-outline-variant",
                orientationClasses[orientation],
                className,
            )}
        />
    );
}
