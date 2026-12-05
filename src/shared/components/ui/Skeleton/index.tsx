import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/shared/lib/cn";

export type SkeletonVariant = "text" | "circular" | "rectangular";

export interface SkeletonProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
    variant?: SkeletonVariant;
    lines?: number;
}

const variantClasses: Record<SkeletonVariant, string> = {
    text: "h-4 w-full rounded-sm",
    circular: "size-10 rounded-full",
    rectangular: "min-h-24 w-full rounded-default",
};

export function Skeleton({
    className,
    lines = 1,
    variant = "text",
    ...divProps
}: SkeletonProps) {
    const count = variant === "text" ? Math.max(1, Math.floor(lines)) : 1;

    return (
        <div
            {...divProps}
            aria-hidden="true"
            className={cn("grid gap-gutter-sm", className)}
        >
            {Array.from({ length: count }, (_, index) => (
                <span
                    key={index}
                    className={cn(
                        "block animate-pulse bg-surface-container-high motion-reduce:animate-none",
                        variantClasses[variant],
                        variant === "text" && index === count - 1 && count > 1 && "w-2/3",
                    )}
                />
            ))}
        </div>
    );
}
