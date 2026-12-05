import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { IconType } from "react-icons";
import { cn } from "@/shared/lib/cn";

export type BadgeVariant =
    | "neutral"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "outline";

export interface BadgeProps extends Omit<ComponentPropsWithoutRef<"span">, "color"> {
    variant?: BadgeVariant;
    icon?: IconType;
    children: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
    neutral: "bg-surface-container text-on-surface-variant",
    primary: "bg-primary-container text-on-primary-container",
    secondary: "bg-secondary-container text-on-secondary-container",
    success: "bg-secondary-container text-on-secondary-container",
    warning: "bg-tertiary-container text-on-tertiary-container",
    danger: "bg-error-container text-on-error-container",
    outline: "border border-outline-variant text-on-surface",
};

export function Badge({
    children,
    className,
    icon: Icon,
    variant = "neutral",
    ...spanProps
}: BadgeProps) {
    return (
        <span
            {...spanProps}
            className={cn(
                "inline-flex min-h-6 items-center gap-gutter-xs rounded-full px-gutter-sm text-label-sm",
                variantClasses[variant],
                className,
            )}
        >
            {Icon && <Icon aria-hidden="true" className="size-3.5 shrink-0" />}
            {children}
        </span>
    );
}
