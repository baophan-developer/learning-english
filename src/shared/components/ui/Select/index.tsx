import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldControlClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface SelectProps extends ComponentPropsWithRef<"select"> {
    label: string;
    labelHidden?: boolean;
    description?: string;
    error?: string;
}

export function Select({
    children,
    className,
    description,
    error,
    id,
    label,
    labelHidden = false,
    required,
    ...selectProps
}: SelectProps) {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const descriptionId = `${selectId}-description`;
    const errorId = `${selectId}-error`;
    const describedBy = [
        selectProps["aria-describedby"],
        description && descriptionId,
        error && errorId,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="grid gap-gutter-xs">
            <label
                className={cn(fieldLabelClassName, labelHidden && "sr-only")}
                htmlFor={selectId}
            >
                {label}
                {required && <span className="text-error"> *</span>}
            </label>
            <select
                {...selectProps}
                id={selectId}
                required={required}
                className={cn(
                    fieldControlClassName,
                    "cursor-pointer",
                    error && "border-error focus-visible:outline-error",
                    className,
                )}
                aria-invalid={error ? true : selectProps["aria-invalid"]}
                aria-describedby={describedBy || undefined}
            >
                {children}
            </select>
            {description && (
                <p id={descriptionId} className={fieldDescriptionClassName}>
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
