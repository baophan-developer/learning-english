import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { Switch, type SwitchProps } from "@/shared/components/ui";

type SwitchBindings = Omit<
    SwitchProps,
    | "label"
    | "description"
    | "error"
    | "name"
    | "checked"
    | "defaultChecked"
    | "onChange"
    | "onBlur"
    | "ref"
>;

export interface SwitchFieldProps<
    T extends FieldValues = FieldValues,
> extends SwitchBindings {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    description?: string;
    required?: boolean;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function SwitchField<T extends FieldValues>({
    control,
    description,
    label,
    name,
    required,
    rules,
    ...switchProps
}: SwitchFieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => (
                <Switch
                    {...switchProps}
                    name={field.name}
                    ref={field.ref}
                    checked={Boolean(field.value)}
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
