import { useId, useState, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldControlClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface TextareaProps extends ComponentPropsWithRef<"textarea"> {
    label: string;
    description?: string;
    error?: string;
    showCount?: boolean;
}

export function Textarea({
    className,
    description,
    error,
    id,
    label,
    maxLength,
    onChange,
    required,
    showCount = maxLength !== undefined,
    value,
    defaultValue,
    ...textareaProps
}: TextareaProps) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const descriptionId = `${textareaId}-description`;
    const errorId = `${textareaId}-error`;
    const countId = `${textareaId}-count`;
    const [uncontrolledValue, setUncontrolledValue] = useState(
        String(defaultValue ?? ""),
    );
    const visibleValue = value !== undefined ? String(value ?? "") : uncontrolledValue;
    const textLength = visibleValue.length;

    const describedBy = [
        textareaProps["aria-describedby"],
        description && descriptionId,
        error && errorId,
        showCount && countId,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="grid gap-gutter-xs">
            <label className={fieldLabelClassName} htmlFor={textareaId}>
                {label}
                {required && <span className="text-error"> *</span>}
            </label>
            <textarea
                {...textareaProps}
                id={textareaId}
                value={value}
                defaultValue={defaultValue}
                maxLength={maxLength}
                required={required}
                rows={textareaProps.rows ?? 2}
                onChange={(event) => {
                    if (value === undefined)
                        setUncontrolledValue(event.currentTarget.value);
                    onChange?.(event);
                }}
                className={cn(
                    fieldControlClassName,
                    "field-sizing-content min-h-20 resize-y",
                    error && "border-error focus-visible:outline-error",
                    className,
                )}
                aria-invalid={error ? true : textareaProps["aria-invalid"]}
                aria-describedby={describedBy || undefined}
            />
            {description && (
                <p id={descriptionId} className={fieldDescriptionClassName}>
                    {description}
                </p>
            )}
            {showCount && (
                <p
                    id={countId}
                    className={cn(fieldDescriptionClassName, "text-right")}
                    aria-live="polite"
                >
                    {textLength}
                    {maxLength !== undefined ? ` / ${maxLength}` : ""} ký tự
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
