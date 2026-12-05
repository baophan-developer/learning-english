import { Link, type LinkProps } from "react-router-dom";
import { cn } from "@/shared/lib/cn";
import type { ButtonVariant } from "../Button";

export interface ButtonLinkProps extends LinkProps {
    variant?: ButtonVariant;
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

export function ButtonLink({
    children,
    className,
    variant = "primary",
    ...linkProps
}: ButtonLinkProps) {
    return (
        <Link
            {...linkProps}
            className={cn(
                "inline-flex min-h-10 cursor-pointer items-center justify-center gap-gutter-sm rounded-default px-gutter-md text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                variantClasses[variant],
                className,
            )}
        >
            {children}
        </Link>
    );
}
