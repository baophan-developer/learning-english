import { useCallback, useEffect, useRef, useState, type FocusEvent } from "react";
import {
    FiAlertCircle,
    FiAlertTriangle,
    FiCheckCircle,
    FiInfo,
    FiX,
} from "react-icons/fi";
import { cn } from "@/shared/lib/cn";
import { useToastStore, type ToastRecord, type ToastVariant } from "../toastStore";

export interface ToastProps extends ToastRecord {
    onDismiss: () => void;
    className?: string;
}

const variantClasses: Record<ToastVariant, string> = {
    info: "border-primary/30 bg-surface-container-lowest text-on-surface",
    success: "border-secondary/30 bg-surface-container-lowest text-on-surface",
    warning: "border-tertiary/40 bg-surface-container-lowest text-on-surface",
    error: "border-error/30 bg-surface-container-lowest text-on-surface",
};

const variantIcons = {
    info: FiInfo,
    success: FiCheckCircle,
    warning: FiAlertTriangle,
    error: FiAlertCircle,
} satisfies Record<ToastVariant, typeof FiInfo>;

export function Toast({
    className,
    duration = 5000,
    id,
    message,
    onDismiss,
    title,
    variant = "info",
}: ToastProps) {
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const remainingTime = useRef(duration);
    const timerStartedAt = useRef(0);
    const onDismissRef = useRef(onDismiss);
    const Icon = variantIcons[variant];
    const urgent = variant === "warning" || variant === "error";
    const paused = hovered || focused;

    useEffect(() => {
        onDismissRef.current = onDismiss;
    }, [onDismiss]);

    useEffect(() => {
        if (duration <= 0 || paused) return;

        timerStartedAt.current = Date.now();
        const timeoutId = window.setTimeout(
            () => onDismissRef.current(),
            remainingTime.current,
        );

        return () => {
            window.clearTimeout(timeoutId);
            remainingTime.current = Math.max(
                0,
                remainingTime.current - (Date.now() - timerStartedAt.current),
            );
        };
    }, [duration, paused]);

    const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
            setFocused(false);
        }
    };

    return (
        <div
            id={id}
            role={urgent ? "alert" : "status"}
            aria-live={urgent ? "assertive" : "polite"}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={handleBlur}
            className={cn(
                "flex items-start gap-gutter-sm rounded-default border p-gutter-md shadow-subtle",
                variantClasses[variant],
                className,
            )}
        >
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <div className="min-w-0 flex-1">
                {title && <p className="text-label-lg">{title}</p>}
                <p className="text-body-sm">{message}</p>
            </div>
            <button
                type="button"
                aria-label="Đóng thông báo"
                onClick={onDismiss}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-default hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <FiX aria-hidden="true" className="size-4" />
            </button>
        </div>
    );
}

export function ToastViewport() {
    const toasts = useToastStore((state) => state.toasts);
    const dismissToast = useToastStore((state) => state.dismissToast);

    const handleDismiss = useCallback((id: string) => dismissToast(id), [dismissToast]);

    if (toasts.length === 0) return null;

    return (
        <div
            role="region"
            aria-label="Thông báo"
            className="fixed bottom-0 right-0 z-50 grid w-full max-w-md gap-gutter-sm p-page-margin"
        >
            {toasts.map((toast) => (
                <Toast
                    key={toast.id}
                    {...toast}
                    onDismiss={() => handleDismiss(toast.id)}
                />
            ))}
        </div>
    );
}
