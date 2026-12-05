import type { ComponentPropsWithoutRef } from "react";
import { FiX } from "react-icons/fi";
import type { IconType } from "react-icons";
import { cn } from "@/shared/lib/cn";

export type ChipVariant =
    | "neutral"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger";

export interface ChipProps extends Omit<ComponentPropsWithoutRef<"span">, "color"> {
    variant?: ChipVariant;
    icon?: IconType;
    onRemove?: () => void;
    removeLabel?: string;
}

const variantClasses: Record<ChipVariant, string> = {
    neutral: "bg-surface-container text-on-surface-variant",
    primary: "bg-primary-container text-on-primary-container",
    secondary: "bg-secondary-container text-on-secondary-container",
    success: "bg-secondary-container text-on-secondary-container",
    warning: "bg-tertiary-container text-on-tertiary-container",
    danger: "bg-error-container text-on-error-container",
};

export function Chip({
    children,
    className,
    icon: Icon,
    onRemove,
    removeLabel = "Gỡ thẻ",
    variant = "neutral",
    ...spanProps
}: ChipProps) {
    return (
        <span
            {...spanProps}
            className={cn(
                "inline-flex min-h-8 max-w-full items-center gap-gutter-xs rounded-full px-gutter-sm text-label-md",
                variantClasses[variant],
                className,
            )}
        >
            {Icon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
            <span className="truncate">{children}</span>
            {onRemove && (
                <button
                    type="button"
                    aria-label={removeLabel}
                    onClick={onRemove}
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-full hover:bg-surface-container/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <FiX aria-hidden="true" className="size-3" />
                </button>
            )}
        </span>
    );
}
