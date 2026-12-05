import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { NumberStepper, type NumberStepperProps } from "@/shared/components/ui";

type NumberFieldBindings = Omit<
    NumberStepperProps,
    | "label"
    | "description"
    | "error"
    | "name"
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "onBlur"
    | "ref"
>;

export interface NumberFieldProps<
    T extends FieldValues = FieldValues,
> extends NumberFieldBindings {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    description?: string;
    required?: boolean;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function NumberField<T extends FieldValues>({
    control,
    description,
    label,
    name,
    required,
    rules,
    ...numberProps
}: NumberFieldProps<T>) {
    return (
        <Controller
            control={control}
            name={name}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => {
                const fieldNumber =
                    typeof field.value === "number"
                        ? field.value
                        : field.value == null || field.value === ""
                          ? undefined
                          : Number(field.value);

                return (
                    <NumberStepper
                        {...numberProps}
                        name={field.name}
                        ref={field.ref}
                        value={Number.isFinite(fieldNumber) ? fieldNumber : undefined}
                        onValueChange={field.onChange}
                        onBlur={field.onBlur}
                        label={label}
                        description={description}
                        required={required}
                        error={fieldState.error?.message}
                    />
                );
            }}
        />
    );
}
