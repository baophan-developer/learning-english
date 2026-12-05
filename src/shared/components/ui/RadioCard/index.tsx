import { useId, type ComponentPropsWithRef } from "react";
import { FiCheck } from "react-icons/fi";
import type { IconType } from "react-icons";
import { cn } from "@/shared/lib/cn";
import {
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface RadioCardOption {
    value: string;
    label: string;
    description: string;
    icon: IconType;
}

export interface RadioCardProps {
    name: string;
    label: string;
    options: RadioCardOption[];
    value: string;
    onChange: (value: string) => void;
    onBlur?: ComponentPropsWithRef<"input">["onBlur"];
    ref?: ComponentPropsWithRef<"input">["ref"];
    error?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
}

export function RadioCard({
    className,
    disabled,
    error,
    label,
    name,
    onBlur,
    onChange,
    options,
    ref,
    required,
    value,
}: RadioCardProps) {
    const generatedId = useId();
    const labelId = `${generatedId}-label`;
    const errorId = `${generatedId}-error`;

    return (
        <fieldset
            role="radiogroup"
            aria-labelledby={labelId}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={error ? true : undefined}
            disabled={disabled}
            className="grid gap-gutter-sm"
        >
            <legend id={labelId} className={fieldLabelClassName}>
                {label}
                {required && (
                    <span aria-hidden="true" className="text-error">
                        {" "}
                        *
                    </span>
                )}
            </legend>
            <div className={cn("grid gap-gutter-sm sm:grid-cols-2", className)}>
                {options.map((option, index) => {
                    const inputId = `${generatedId}-${index}`;
                    const selected = value === option.value;
                    const Icon = option.icon;

                    return (
                        <label
                            key={option.value}
                            htmlFor={inputId}
                            className={cn(
                                "relative flex min-h-32 cursor-pointer items-start gap-gutter-md rounded-md border p-gutter-md transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-40",
                                selected
                                    ? "border-2 border-primary bg-primary-container/10"
                                    : "border-outline-variant bg-surface-container-lowest",
                            )}
                        >
                            <input
                                ref={index === 0 ? ref : undefined}
                                id={inputId}
                                type="radio"
                                name={name}
                                value={option.value}
                                checked={selected}
                                required={required}
                                disabled={disabled}
                                aria-invalid={error ? true : undefined}
                                aria-describedby={error ? errorId : undefined}
                                onChange={() => onChange(option.value)}
                                onBlur={onBlur}
                                className="sr-only"
                            />
                            <Icon
                                aria-hidden="true"
                                className="mt-1 size-6 shrink-0 text-primary"
                            />
                            <span className="grid gap-gutter-xs">
                                <span className={fieldLabelClassName}>
                                    {option.label}
                                </span>
                                <span className={fieldDescriptionClassName}>
                                    {option.description}
                                </span>
                            </span>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    "absolute right-gutter-sm top-gutter-sm inline-flex size-6 items-center justify-center rounded-full border",
                                    selected
                                        ? "border-primary bg-primary text-on-primary"
                                        : "border-outline",
                                )}
                            >
                                {selected && <FiCheck className="size-4" />}
                            </span>
                        </label>
                    );
                })}
            </div>
            {error && (
                <p id={errorId} className={fieldErrorClassName} role="alert">
                    <span aria-hidden="true" className={fieldErrorMarkerClassName}>
                        !
                    </span>
                    {error}
                </p>
            )}
        </fieldset>
    );
}
