import { useId, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface FormFieldProps {
    label: string;
    children: ReactNode;
    id?: string;
    htmlFor?: string;
    description?: string;
    error?: string;
    required?: boolean;
    className?: string;
}

export function FormField({
    children,
    className,
    description,
    error,
    id,
    htmlFor,
    label,
    required,
}: FormFieldProps) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const descriptionId = `${fieldId}-description`;
    const errorId = `${fieldId}-error`;

    return (
        <div className={cn("grid gap-gutter-xs", className)}>
            <label htmlFor={htmlFor ?? id} className="text-label-lg text-on-surface">
                {label}
                {required && <span className="text-error"> *</span>}
            </label>
            {children}
            {description && (
                <p id={descriptionId} className="text-body-sm text-on-surface-variant">
                    {description}
                </p>
            )}
            {error && (
                <p
                    id={errorId}
                    className="flex items-center gap-gutter-xs text-body-sm text-error"
                    role="alert"
                >
                    <span
                        aria-hidden="true"
                        className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-error-container text-label-sm text-on-error-container"
                    >
                        !
                    </span>
                    {error}
                </p>
            )}
        </div>
    );
}
