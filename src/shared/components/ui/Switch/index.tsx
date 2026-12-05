import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface SwitchProps extends Omit<ComponentPropsWithRef<"input">, "type"> {
    label: string;
    description?: string;
    error?: string;
}

export function Switch({
    className,
    description,
    error,
    id,
    label,
    required,
    ...inputProps
}: SwitchProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const describedBy = [
        inputProps["aria-describedby"],
        description && descriptionId,
        error && errorId,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="grid gap-gutter-xs">
            <label
                htmlFor={inputId}
                className="relative flex min-h-12 cursor-pointer items-center gap-gutter-sm"
            >
                <input
                    {...inputProps}
                    id={inputId}
                    type="checkbox"
                    role="switch"
                    required={required}
                    aria-invalid={error ? true : inputProps["aria-invalid"]}
                    aria-describedby={describedBy || undefined}
                    className={cn("peer sr-only", className)}
                />
                <span
                    aria-hidden="true"
                    className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-outline transition-colors duration-state-change ease-state-change peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary peer-disabled:cursor-not-allowed peer-disabled:opacity-40"
                />
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute start-1 top-1/2 size-4 -translate-y-1/2 rounded-full bg-surface-container-lowest transition-transform duration-state-change ease-state-change peer-checked:translate-x-5"
                />
                <span className={fieldLabelClassName}>
                    {label}
                    {required && <span className="text-error"> *</span>}
                </span>
            </label>
            {description && (
                <p
                    id={descriptionId}
                    className={cn(fieldDescriptionClassName, "pl-page-margin")}
                >
                    {description}
                </p>
            )}
            {error && (
                <p id={errorId} className={fieldErrorClassName}>
                    <span aria-hidden="true" className={fieldErrorMarkerClassName}>
                        !
                    </span>
                    {error}
                </p>
            )}
        </div>
    );
}
