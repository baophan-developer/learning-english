import { useId, useState, type ComponentPropsWithRef, type DragEvent } from "react";
import { cn } from "@/shared/lib/cn";
import {
    fieldDescriptionClassName,
    fieldErrorClassName,
    fieldErrorMarkerClassName,
    fieldLabelClassName,
} from "../fieldStyles";

export interface FileUploadProps {
    label: string;
    description?: string;
    error?: string;
    disabled?: boolean;
    name?: string;
    id?: string;
    className?: string;
    ref?: ComponentPropsWithRef<"input">["ref"];
    onFileSelect?: (file: File) => void;
}

export function FileUpload({
    className,
    description,
    disabled = false,
    error,
    id,
    label,
    name,
    onFileSelect,
    ref,
}: FileUploadProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const [selectedFile, setSelectedFile] = useState<File>();
    const [validationError, setValidationError] = useState<string>();
    const [isDragging, setIsDragging] = useState(false);
    const feedback = error ?? validationError;
    const describedBy = [description && descriptionId, feedback && errorId]
        .filter(Boolean)
        .join(" ");

    const acceptFile = (file: File | undefined) => {
        if (!file) return;
        if (!file.name.toLocaleLowerCase().endsWith(".json")) {
            setSelectedFile(undefined);
            setValidationError("Chỉ chấp nhận tệp JSON.");
            return;
        }

        setValidationError(undefined);
        setSelectedFile(file);
        onFileSelect?.(file);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragging(false);
        if (disabled) return;
        acceptFile(event.dataTransfer.files[0]);
    };

    return (
        <div className={cn("grid gap-gutter-xs", className)}>
            <label htmlFor={inputId} className={fieldLabelClassName}>
                {label}
            </label>
            <div
                onDragOver={(event) => {
                    event.preventDefault();
                    if (!disabled) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={cn(
                    "grid min-h-32 justify-items-center gap-gutter-sm rounded-lg border border-dashed border-outline-variant bg-surface-container-lowest p-gutter-lg text-center transition-colors duration-state-change ease-state-change has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
                    isDragging && "border-primary bg-primary-container/20",
                    feedback && "border-error",
                    disabled && "cursor-not-allowed opacity-40",
                    !disabled && "hover:border-primary",
                )}
            >
                <input
                    ref={ref}
                    id={inputId}
                    type="file"
                    name={name}
                    accept=".json,application/json"
                    disabled={disabled}
                    aria-invalid={feedback ? true : undefined}
                    aria-describedby={describedBy || undefined}
                    onChange={(event) => {
                        acceptFile(event.currentTarget.files?.[0]);
                        event.currentTarget.value = "";
                    }}
                    className="sr-only"
                />
                <p className={fieldDescriptionClassName}>Kéo thả tệp JSON vào đây hoặc</p>
                <label
                    htmlFor={inputId}
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-default border border-outline-variant bg-surface-container-low px-gutter-md text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    Chọn tệp JSON
                </label>
                {selectedFile && (
                    <p className="text-body-sm text-on-surface" aria-live="polite">
                        Đã chọn: {selectedFile.name}
                    </p>
                )}
            </div>
            {description && (
                <p id={descriptionId} className={fieldDescriptionClassName}>
                    {description}
                </p>
            )}
            {feedback && (
                <p id={errorId} className={fieldErrorClassName}>
                    <span aria-hidden="true" className={fieldErrorMarkerClassName}>
                        !
                    </span>
                    {feedback}
                </p>
            )}
        </div>
    );
}
