import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { Textarea, type TextareaProps } from "@/shared/components/ui";

type TextareaBindings = Omit<
    TextareaProps,
    | "label"
    | "description"
    | "error"
    | "name"
    | "value"
    | "defaultValue"
    | "onChange"
    | "onBlur"
    | "ref"
>;

export interface TextareaFieldProps<
    T extends FieldValues = FieldValues,
> extends TextareaBindings {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    description?: string;
    required?: boolean;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function TextareaField<T extends FieldValues>({
    control,
    description,
    label,
    name,
    required,
    rules,
    ...textareaProps
}: TextareaFieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => (
                <Textarea
                    {...textareaProps}
                    name={field.name}
                    ref={field.ref}
                    value={field.value == null ? "" : String(field.value)}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    label={label}
                    description={description}
                    required={required}
                    error={fieldState.error?.message}
                />
            )}
        />
    );
}
