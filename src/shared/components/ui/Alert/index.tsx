import type { ComponentPropsWithoutRef, ReactNode } from "react";
import {
    FiAlertCircle,
    FiAlertTriangle,
    FiCheckCircle,
    FiInfo,
    FiX,
} from "react-icons/fi";
import { cn } from "@/shared/lib/cn";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
    variant?: AlertVariant;
    title?: string;
    children: ReactNode;
    onDismiss?: () => void;
}

const variantClasses: Record<AlertVariant, string> = {
    info: "border-primary/30 bg-primary-container/20 text-on-surface",
    success: "border-secondary/30 bg-secondary-container/40 text-on-surface",
    warning: "border-tertiary/40 bg-tertiary-container/15 text-on-surface",
    error: "border-error/30 bg-error-container/40 text-on-surface",
};

const variantIcons = {
    info: FiInfo,
    success: FiCheckCircle,
    warning: FiAlertTriangle,
    error: FiAlertCircle,
} satisfies Record<AlertVariant, typeof FiInfo>;

export function Alert({
    children,
    className,
    onDismiss,
    title,
    variant = "info",
    ...divProps
}: AlertProps) {
    const Icon = variantIcons[variant];
    const urgent = variant === "warning" || variant === "error";

    return (
        <div
            {...divProps}
            role={urgent ? "alert" : "status"}
            aria-live={urgent ? "assertive" : "polite"}
            className={cn(
                "flex items-start gap-gutter-sm rounded-default border p-gutter-md",
                variantClasses[variant],
                className,
            )}
        >
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <div className="min-w-0 flex-1">
                {title && <p className="text-label-lg">{title}</p>}
                <div className="text-body-sm">{children}</div>
            </div>
            {onDismiss && (
                <button
                    type="button"
                    aria-label="Đóng thông báo"
                    onClick={onDismiss}
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-default hover:bg-surface-container/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <FiX aria-hidden="true" className="size-4" />
                </button>
            )}
        </div>
    );
}
