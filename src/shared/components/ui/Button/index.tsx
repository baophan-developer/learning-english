import type { ComponentPropsWithRef } from "react";
import { FiLoader } from "react-icons/fi";
import { cn } from "@/shared/lib/cn";

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "outline"
    | "transparent"
    | "danger";

export interface ButtonProps extends ComponentPropsWithRef<"button"> {
    variant?: ButtonVariant;
    loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
    primary: "bg-primary text-on-primary hover:bg-primary/90",
    secondary:
        "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80",
    outline:
        "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
    transparent: "bg-transparent text-on-surface hover:bg-surface-container",
    danger: "bg-error text-on-error hover:bg-error/90",
};

export function Button({
    children,
    className,
    disabled,
    loading = false,
    type,
    variant = "primary",
    ...buttonProps
}: ButtonProps) {
    return (
        <button
            {...buttonProps}
            type={type ?? "button"}
            disabled={disabled || loading}
            aria-busy={loading || buttonProps["aria-busy"]}
            className={cn(
                "inline-flex min-h-10 cursor-pointer items-center justify-center gap-gutter-sm rounded-default px-gutter-md text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
                variantClasses[variant],
                className,
            )}
        >
            {loading && (
                <FiLoader
                    aria-hidden="true"
                    className="size-4 motion-safe:animate-spin"
                />
            )}
            {children}
        </button>
    );
}
