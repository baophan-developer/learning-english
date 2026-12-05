import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { Select, type SelectProps } from "@/shared/components/ui";

type SelectBindings = Omit<
    SelectProps,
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

export interface SelectFieldProps<
    T extends FieldValues = FieldValues,
> extends SelectBindings {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    description?: string;
    required?: boolean;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function SelectField<T extends FieldValues>({
    children,
    control,
    description,
    label,
    name,
    required,
    rules,
    ...selectProps
}: SelectFieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => (
                <Select
                    {...selectProps}
                    name={field.name}
                    ref={field.ref}
                    value={field.value == null ? "" : String(field.value)}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    label={label}
                    description={description}
                    required={required}
                    error={fieldState.error?.message}
                >
                    {children}
                </Select>
            )}
        ></Controller>
    );
}
