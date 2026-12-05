import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldControlClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface InputFieldProps extends ComponentPropsWithRef<"input"> {
    label: string;
    description?: string;
    error?: string;
}

export function InputField({
    className,
    description,
    error,
    id,
    label,
    required,
    ...inputProps
}: InputFieldProps) {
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
            <label className={fieldLabelClassName} htmlFor={inputId}>
                {label}
                {required && (
                    <span aria-hidden="true" className="text-error">
                        {" "}
                        *
                    </span>
                )}
            </label>
            <input
                {...inputProps}
                id={inputId}
                required={required}
                className={cn(
                    fieldControlClassName,
                    error && "border-error focus-visible:outline-error",
                    className,
                )}
                aria-invalid={error ? true : inputProps["aria-invalid"]}
                aria-describedby={describedBy || undefined}
            />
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
