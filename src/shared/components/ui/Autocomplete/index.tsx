import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldControlClassName,
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface AutocompleteProps extends Omit<
    ComponentPropsWithRef<"input">,
    "list" | "type"
> {
    label: string;
    options: string[];
    description?: string;
    error?: string;
}

export function Autocomplete({
    className,
    description,
    error,
    id,
    label,
    options,
    required,
    ...inputProps
}: AutocompleteProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const listId = `${inputId}-options`;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const describedBy = [
        inputProps["aria-describedby"],
        description && descriptionId,
        error && errorId,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="grid gap-gutter-xs">
            <label className={fieldLabelClassName} htmlFor={inputId}>
                {label}
                {required && <span className="text-error"> *</span>}
            </label>
            <input
                {...inputProps}
                id={inputId}
                list={listId}
                type="text"
                required={required}
                role="combobox"
                aria-autocomplete="list"
                aria-invalid={error ? true : inputProps["aria-invalid"]}
                aria-describedby={describedBy || undefined}
                className={cn(
                    fieldControlClassName,
                    error && "border-error focus-visible:outline-error",
                    className,
                )}
            />
            <datalist id={listId}>
                {options.map((option) => (
                    <option key={option} value={option} />
                ))}
            </datalist>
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
