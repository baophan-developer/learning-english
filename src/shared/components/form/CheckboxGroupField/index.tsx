import { useId } from "react";
import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { Checkbox } from "@/shared/components/ui";
import { cn } from "@/shared/lib/cn";

export interface CheckboxGroupOption {
    value: string;
    label: string;
    description?: string;
    disabled?: boolean;
}

export interface CheckboxGroupFieldProps<T extends FieldValues = FieldValues> {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    options: CheckboxGroupOption[];
    description?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function CheckboxGroupField<T extends FieldValues>({
    className,
    control,
    description,
    disabled,
    label,
    name,
    options,
    required,
    rules,
}: CheckboxGroupFieldProps<T>) {
    const generatedId = useId();
    const descriptionId = `${generatedId}-description`;
    const errorId = `${generatedId}-error`;
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ??
                (required
                    ? {
                          validate: (value) =>
                              (Array.isArray(value) && value.length > 0) ||
                              `${label} là bắt buộc.`,
                      }
                    : undefined)
            }
            render={({ field, fieldState }) => {
                const selectedValues: string[] = Array.isArray(field.value)
                    ? field.value.filter(
                          (value: unknown): value is string => typeof value === "string",
                      )
                    : [];
                const error = fieldState.error?.message;
                const describedBy = [description && descriptionId, error && errorId]
                    .filter(Boolean)
                    .join(" ");

                return (
                    <fieldset
                        className={cn("grid gap-gutter-sm", className)}
                        disabled={disabled}
                        aria-required={required}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={describedBy || undefined}
                    >
                        <legend className="text-label-lg text-on-surface">
                            {label}
                            {required && <span className="text-error"> *</span>}
                        </legend>
                        <div className="grid gap-gutter-xs">
                            {options.map((option, index) => {
                                const inputId = `${generatedId}-${index}`;
                                return (
                                    <Checkbox
                                        key={option.value}
                                        id={inputId}
                                        name={field.name}
                                        value={option.value}
                                        label={option.label}
                                        description={option.description}
                                        disabled={disabled || option.disabled}
                                        checked={selectedValues.includes(option.value)}
                                        onBlur={field.onBlur}
                                        onChange={(event) => {
                                            const nextValues = event.currentTarget.checked
                                                ? [...selectedValues, option.value]
                                                : selectedValues.filter(
                                                      (value) => value !== option.value,
                                                  );
                                            field.onChange(nextValues);
                                        }}
                                    />
                                );
                            })}
                        </div>
                        {description && (
                            <p
                                id={descriptionId}
                                className="text-body-sm text-on-surface-variant"
                            >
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
                    </fieldset>
                );
            }}
        ></Controller>
    );
}
