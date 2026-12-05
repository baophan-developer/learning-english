import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/shared/lib/cn";

export type CardVariant = "default" | "interactive" | "outlined";

export interface CardProps extends ComponentPropsWithoutRef<"article"> {
    variant?: CardVariant;
}

const variantClasses: Record<CardVariant, string> = {
    default: "border-outline-variant bg-surface-container-lowest",
    interactive:
        "border-outline-variant bg-surface-container-lowest hover:border-outline hover:bg-surface-container-low focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
    outlined: "border-outline bg-transparent",
};

export function Card({ className, variant = "default", ...articleProps }: CardProps) {
    return (
        <article
            {...articleProps}
            className={cn(
                "rounded-lg border p-gutter-lg text-on-surface transition-colors duration-state-change ease-state-change",
                variantClasses[variant],
                className,
            )}
        />
    );
}
