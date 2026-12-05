import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/shared/lib/cn";

export interface ProgressProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
    label: string;
    value?: number;
    max?: number;
    showValue?: boolean;
}

export function Progress({
    className,
    label,
    max = 100,
    showValue = false,
    value,
    ...divProps
}: ProgressProps) {
    const safeMax = max > 0 ? max : 100;
    const safeValue =
        value === undefined ? undefined : Math.min(Math.max(value, 0), safeMax);
    const percentage =
        safeValue === undefined ? undefined : Math.round((safeValue / safeMax) * 100);

    return (
        <div {...divProps} className={cn("grid gap-gutter-xs", className)}>
            <div className="flex items-center justify-between gap-gutter-sm">
                <span className="text-label-md text-on-surface">{label}</span>
                {showValue && percentage !== undefined && (
                    <span className="text-body-sm text-on-surface-variant">
                        {percentage}%
                    </span>
                )}
            </div>
            <progress
                aria-label={label}
                className="h-2 w-full accent-primary"
                max={safeMax}
                value={safeValue}
            />
        </div>
    );
}
