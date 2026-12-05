import { useId, useState, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldControlClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface NumberStepperProps {
    label: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    name?: string;
    id?: string;
    disabled?: boolean;
    required?: boolean;
    description?: string;
    error?: string;
    className?: string;
    inputClassName?: string;
    ref?: ComponentPropsWithRef<"input">["ref"];
    onBlur?: ComponentPropsWithRef<"input">["onBlur"];
    onValueChange?: (value: number | undefined) => void;
}

export function NumberStepper({
    className,
    defaultValue,
    description,
    disabled = false,
    error,
    id,
    inputClassName,
    label,
    max,
    min,
    name,
    onBlur,
    onValueChange,
    ref,
    required,
    step = 1,
    value,
}: NumberStepperProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const [internalValue, setInternalValue] = useState(String(defaultValue ?? ""));
    const currentText = value !== undefined ? String(value) : internalValue;
    const currentNumber = currentText === "" ? undefined : Number(currentText);
    const describedBy = [description && descriptionId, error && errorId]
        .filter(Boolean)
        .join(" ");

    const clamp = (nextValue: number) => {
        let clampedValue = nextValue;
        if (min !== undefined) clampedValue = Math.max(min, clampedValue);
        if (max !== undefined) clampedValue = Math.min(max, clampedValue);
        return clampedValue;
    };

    const updateValue = (nextValue: number | undefined) => {
        if (value === undefined) {
            setInternalValue(nextValue === undefined ? "" : String(nextValue));
        }
        onValueChange?.(nextValue);
    };

    const changeByStep = (direction: -1 | 1) => {
        const baseValue = currentNumber ?? min ?? 0;
        updateValue(clamp(baseValue + direction * step));
    };

    return (
        <div className={cn("grid gap-gutter-xs", className)}>
            <label className={fieldLabelClassName} htmlFor={inputId}>
                {label}
                {required && <span className="text-error"> *</span>}
            </label>
            <div className="flex items-center gap-gutter-sm">
                <button
                    type="button"
                    aria-label={`Giảm ${label}`}
                    disabled={
                        disabled ||
                        (min !== undefined &&
                            currentNumber !== undefined &&
                            currentNumber <= min)
                    }
                    onClick={() => changeByStep(-1)}
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-default border border-outline-variant bg-surface-container-lowest text-title-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                    −
                </button>
                <input
                    ref={ref}
                    id={inputId}
                    type="number"
                    name={name}
                    value={currentText}
                    min={min}
                    max={max}
                    step={step}
                    disabled={disabled}
                    required={required}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy || undefined}
                    onChange={(event) => {
                        const nextText = event.currentTarget.value;
                        if (value === undefined) setInternalValue(nextText);
                        const nextNumber = nextText === "" ? undefined : Number(nextText);
                        if (nextNumber === undefined || Number.isFinite(nextNumber)) {
                            onValueChange?.(nextNumber);
                        }
                    }}
                    onBlur={(event) => {
                        if (event.currentTarget.value !== "") {
                            const parsedValue = Number(event.currentTarget.value);
                            if (Number.isFinite(parsedValue))
                                updateValue(clamp(parsedValue));
                        }
                        onBlur?.(event);
                    }}
                    className={cn(
                        fieldControlClassName,
                        "text-center",
                        error && "border-error focus-visible:outline-error",
                        inputClassName,
                    )}
                />
                <button
                    type="button"
                    aria-label={`Tăng ${label}`}
                    disabled={
                        disabled ||
                        (max !== undefined &&
                            currentNumber !== undefined &&
                            currentNumber >= max)
                    }
                    onClick={() => changeByStep(1)}
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-default border border-outline-variant bg-surface-container-lowest text-title-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                    +
                </button>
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
        </div>
    );
}
