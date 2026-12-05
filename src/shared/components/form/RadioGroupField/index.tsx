import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { Radio, type RadioOption } from "@/shared/components/ui";

export interface RadioGroupFieldProps<T extends FieldValues = FieldValues> {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    options: RadioOption[];
    description?: string;
    required?: boolean;
    disabled?: boolean;
    variant?: "standard" | "card";
    className?: string;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function RadioGroupField<T extends FieldValues>({
    className,
    control,
    description,
    disabled,
    label,
    name,
    options,
    required,
    rules,
    variant,
}: RadioGroupFieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => (
                <Radio
                    name={field.name}
                    label={label}
                    options={options}
                    value={field.value == null ? "" : String(field.value)}
                    onChange={field.onChange}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    required={required}
                    disabled={disabled}
                    description={description}
                    error={fieldState.error?.message}
                    variant={variant}
                    className={className}
                />
            )}
        />
    );
}
