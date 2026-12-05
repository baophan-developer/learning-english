import { useId, type ReactNode } from "react";
import {
    Controller,
    type Control,
    type FieldPath,
    type FieldValues,
    type RegisterOptions,
} from "react-hook-form";
import { RichTextEditor } from "@/shared/components/rich-text";
import { FormField } from "../FormField";

export interface RichTextFieldProps<T extends FieldValues = FieldValues> {
    name: FieldPath<T>;
    control?: Control<T>;
    label: string;
    description?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
    contentClassName?: string;
    placeholder?: string;
    maxLength?: number;
    toolbar?: "full" | "basic";
    status?: ReactNode;
    rules?: RegisterOptions<T, FieldPath<T>>;
}

export function RichTextField<T extends FieldValues>({
    className,
    contentClassName,
    control,
    description,
    disabled,
    label,
    maxLength,
    name,
    placeholder,
    required,
    rules,
    status,
    toolbar,
}: RichTextFieldProps<T>) {
    const generatedId = useId();
    const editorId = `${generatedId}-editor`;
    const descriptionId = `${editorId}-description`;
    const errorId = `${editorId}-error`;

    return (
        <Controller
            control={control}
            name={name}
            disabled={disabled}
            rules={
                rules ?? (required ? { required: `${label} là bắt buộc.` } : undefined)
            }
            render={({ field, fieldState }) => {
                const error = fieldState.error?.message;
                const describedBy = [description && descriptionId, error && errorId]
                    .filter(Boolean)
                    .join(" ");

                return (
                    <FormField
                        id={editorId}
                        htmlFor={editorId}
                        label={label}
                        description={description}
                        error={error}
                        required={required}
                        className={className}
                    >
                        <RichTextEditor
                            id={editorId}
                            aria-label={label}
                            aria-describedby={describedBy || undefined}
                            value={field.value == null ? "" : String(field.value)}
                            onChange={field.onChange}
                            placeholder={placeholder}
                            maxLength={maxLength}
                            disabled={field.disabled}
                            invalid={Boolean(error)}
                            contentClassName={contentClassName}
                            toolbar={toolbar}
                            status={status}
                        />
                    </FormField>
                );
            }}
        />
    );
}
