```tsx
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/shared/lib/cn";
import { Spinner } from "./Spinner";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
    primary: "bg-primary text-on-primary hover:bg-primary/90 active:bg-primary/80",
    secondary:
        "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80",
    ghost: "bg-transparent text-primary hover:bg-surface-low",
    danger: "bg-error text-on-error hover:bg-error/90",
};

const sizeClasses: Record<ButtonSize, string> = {
    sm: "h-8 px-3 text-label-md",
    md: "h-10 px-4 text-label-lg",
    lg: "h-12 px-6 text-title-md",
};

export function Button({
    variant = "primary",
    size = "md",
    loading = false,
    disabled,
    className,
    children,
    type = "button",
    ...rest
}: ButtonProps) {
    const isDisabled = disabled || loading;
    return (
        <button
            type={type}
            disabled={isDisabled}
            aria-busy={loading || undefined}
            className={cn(
                "inline-flex items-center justify-center gap-2 rounded font-sans transition-colors duration-[120ms] ease-out",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                "disabled:cursor-not-allowed disabled:opacity-40",
                variantClasses[variant],
                sizeClasses[size],
                className,
            )}
            {...rest}
        >
            {loading && <Spinner aria-hidden className="h-4 w-4" />}
            {children}
        </button>
    );
}
```

Ghi chú cho Agent: tên token trong class (`bg-surface-low`, `text-label-md`...) phải khớp đúng với những gì
đã khai báo ở Bước A2. Nếu khác, sửa class cho khớp cấu hình, không sửa ngược cấu hình cho khớp ví dụ này.
