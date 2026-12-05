import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { InputField, type InputFieldProps } from "@/shared/components/ui";

type InputFieldBindings = Omit<
    InputFieldProps,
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

export interface TextFieldProps<
    T extends FieldValues = FieldValues,
> extends InputFieldBindings {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    description?: string;
    required?: boolean;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function TextField<T extends FieldValues>({
    control,
    description,
    label,
    name,
    required,
    rules,
    ...inputProps
}: TextFieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => (
                <InputField
                    {...inputProps}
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
