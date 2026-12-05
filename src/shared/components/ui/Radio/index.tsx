import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface RadioOption {
    value: string;
    label: ReactNode;
    description?: string;
    disabled?: boolean;
}

export interface RadioProps {
    name: string;
    label: string;
    options: RadioOption[];
    description?: string;
    value?: string;
    defaultValue?: string;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    variant?: "standard" | "card";
    className?: string;
    onChange?: ComponentPropsWithRef<"input">["onChange"];
    onBlur?: ComponentPropsWithRef<"input">["onBlur"];
    ref?: ComponentPropsWithRef<"input">["ref"];
}

export function Radio({
    className,
    defaultValue,
    disabled,
    error,
    description,
    label,
    name,
    onChange,
    onBlur,
    options,
    ref,
    required,
    value,
    variant = "standard",
}: RadioProps) {
    const generatedId = useId();
    const errorId = `${generatedId}-error`;
    const descriptionId = `${generatedId}-description`;
    const describedBy = [description && descriptionId, error && errorId]
        .filter(Boolean)
        .join(" ");

    return (
        <fieldset
            className="grid gap-gutter-sm"
            disabled={disabled}
            aria-describedby={describedBy || undefined}
            aria-invalid={error ? true : undefined}
        >
            <legend className={fieldLabelClassName}>
                {label}
                {required && <span className="text-error"> *</span>}
            </legend>
            <div
                className={cn(
                    "grid gap-gutter-sm",
                    variant === "card" && "sm:grid-cols-2",
                    className,
                )}
            >
                {options.map((option, index) => {
                    const inputId = `${generatedId}-${index}`;
                    const optionDisabled = disabled || option.disabled;
                    const isChecked =
                        value !== undefined ? value === option.value : undefined;
                    const isDefaultChecked =
                        value === undefined ? defaultValue === option.value : undefined;

                    return (
                        <label
                            key={option.value}
                            htmlFor={inputId}
                            className={cn(
                                "flex min-h-12 cursor-pointer items-start gap-gutter-sm rounded-default p-gutter-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-lowest has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40",
                                variant === "card"
                                    ? "border border-outline-variant has-[:checked]:border-primary has-[:checked]:bg-primary-container/20"
                                    : "border border-transparent",
                            )}
                        >
                            <input
                                ref={index === 0 ? ref : undefined}
                                id={inputId}
                                type="radio"
                                name={name}
                                value={option.value}
                                required={required}
                                disabled={optionDisabled}
                                checked={isChecked}
                                defaultChecked={isDefaultChecked}
                                onChange={onChange}
                                onBlur={onBlur}
                                className="mt-1 size-5 shrink-0 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                aria-invalid={error ? true : undefined}
                                aria-describedby={error ? errorId : undefined}
                            />
                            <span className="grid gap-gutter-xs">
                                <span className={fieldLabelClassName}>
                                    {option.label}
                                </span>
                                {option.description && (
                                    <span className={fieldDescriptionClassName}>
                                        {option.description}
                                    </span>
                                )}
                            </span>
                        </label>
                    );
                })}
            </div>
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
        </fieldset>
    );
}
