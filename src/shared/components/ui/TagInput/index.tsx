import { useId, useState, type ComponentPropsWithRef, type KeyboardEvent } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface TagInputProps extends Omit<
    ComponentPropsWithRef<"input">,
    "type" | "value" | "defaultValue" | "onChange" | "size"
> {
    label: string;
    value?: string[];
    defaultValue?: string[];
    description?: string;
    error?: string;
    maxTags?: number;
    onChange?: (tags: string[]) => void;
}

export function TagInput({
    className,
    defaultValue = [],
    description,
    disabled,
    error,
    id,
    label,
    maxTags,
    onChange,
    required,
    value,
    ...inputProps
}: TagInputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const [internalTags, setInternalTags] = useState(defaultValue);
    const [inputValue, setInputValue] = useState("");
    const tags = value ?? internalTags;
    const isFull = maxTags !== undefined && tags.length >= maxTags;
    const describedBy = [
        inputProps["aria-describedby"],
        description && descriptionId,
        error && errorId,
    ]
        .filter(Boolean)
        .join(" ");

    const updateTags = (nextTags: string[]) => {
        if (value === undefined) setInternalTags(nextTags);
        onChange?.(nextTags);
    };

    const addTag = () => {
        const nextTag = inputValue.trim();
        if (
            !nextTag ||
            isFull ||
            tags.some((tag) => tag.toLocaleLowerCase() === nextTag.toLocaleLowerCase())
        ) {
            setInputValue("");
            return;
        }

        updateTags([...tags, nextTag]);
        setInputValue("");
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        inputProps.onKeyDown?.(event);
        if (event.defaultPrevented) return;

        if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addTag();
        } else if (event.key === "Backspace" && inputValue === "" && tags.length > 0) {
            updateTags(tags.slice(0, -1));
        }
    };

    return (
        <div className={cn("grid gap-gutter-xs", className)}>
            <label className={fieldLabelClassName} htmlFor={inputId}>
                {label}
                {required && <span className="text-error"> *</span>}
            </label>
            <div
                className={cn(
                    "flex min-h-12 flex-wrap items-center gap-gutter-sm rounded-default border border-outline-variant bg-surface-container-lowest p-gutter-sm transition-colors duration-state-change ease-state-change hover:border-outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
                    error && "border-error focus-within:outline-error",
                    disabled && "cursor-not-allowed opacity-40",
                )}
            >
                <div role="list" className="contents">
                    {tags.map((tag, index) => (
                        <span
                            key={`${tag}-${index}`}
                            role="listitem"
                            className="inline-flex min-h-10 items-center gap-gutter-xs rounded-full bg-secondary-container px-gutter-sm text-label-md text-on-secondary-container"
                        >
                            {tag}
                            <button
                                type="button"
                                aria-label={`Xóa thẻ ${tag}`}
                                disabled={disabled}
                                onClick={() =>
                                    updateTags(
                                        tags.filter((_, tagIndex) => tagIndex !== index),
                                    )
                                }
                                className="inline-flex min-h-8 min-w-8 items-center justify-center rounded-full text-on-secondary-container transition-colors duration-state-change ease-state-change hover:bg-surface-container-lowest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed"
                            >
                                ×
                            </button>
                        </span>
                    ))}
                </div>
                <input
                    {...inputProps}
                    id={inputId}
                    type="text"
                    value={inputValue}
                    disabled={disabled || isFull}
                    required={required && tags.length === 0}
                    aria-required={required}
                    aria-invalid={error ? true : inputProps["aria-invalid"]}
                    aria-describedby={describedBy || undefined}
                    onChange={(event) => {
                        setInputValue(event.currentTarget.value);
                    }}
                    onKeyDown={handleKeyDown}
                    className="min-h-10 min-w-32 flex-1 border-0 bg-transparent px-gutter-xs text-body-md text-on-surface outline-none placeholder:text-on-surface-variant/70 disabled:cursor-not-allowed"
                />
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
