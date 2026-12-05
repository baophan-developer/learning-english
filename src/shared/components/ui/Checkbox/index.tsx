import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface CheckboxProps extends Omit<ComponentPropsWithRef<"input">, "type"> {
    label: string;
    description?: string;
    error?: string;
}

export function Checkbox({
    className,
    description,
    error,
    id,
    label,
    required,
    ...inputProps
}: CheckboxProps) {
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
            <label className="flex min-h-12 cursor-pointer items-center gap-gutter-sm">
                <input
                    {...inputProps}
                    id={inputId}
                    type="checkbox"
                    required={required}
                    aria-invalid={error ? true : inputProps["aria-invalid"]}
                    aria-describedby={describedBy || undefined}
                    className={cn(
                        "size-5 shrink-0 rounded-sm border-outline accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
                        error && "accent-error",
                        className,
                    )}
                />
                <span className={fieldLabelClassName}>
                    {label}
                    {required && <span className="text-error"> *</span>}
                </span>
            </label>
            {description && (
                <p
                    id={descriptionId}
                    className={cn(fieldDescriptionClassName, "pl-gutter-xl")}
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
