import { useId, type DragEvent } from "react";
import {
    useFormContext,
    useFormState,
    type FieldPath,
    type FieldValues,
} from "react-hook-form";
import { Checkbox, InputField } from "@/shared/components/ui";
import { cn } from "@/shared/lib/cn";

export interface FieldArrayRowProps<T extends FieldValues = FieldValues> {
    name: FieldPath<T>;
    secondaryName?: FieldPath<T>;
    correctName?: FieldPath<T>;
    label: string;
    secondaryLabel?: string;
    correctLabel?: string;
    index: number;
    onRemove: () => void;
    onMove?: (fromIndex: number, toIndex: number) => void;
    isFirst?: boolean;
    isLast?: boolean;
    disabled?: boolean;
    className?: string;
}

export function FieldArrayRow<T extends FieldValues>({
    className,
    correctLabel = "Đáp án đúng",
    correctName,
    disabled = false,
    index,
    isFirst = false,
    isLast = false,
    label,
    onMove,
    onRemove,
    secondaryLabel = "Vế ghép",
    secondaryName,
    name,
}: FieldArrayRowProps<T>) {
    const generatedId = useId();
    const { control, getFieldState, register } = useFormContext<T>();
    const primaryFormState = useFormState({ control, name });
    const secondaryFormState = useFormState({ control, name: secondaryName ?? name });
    const primaryRegistration = register(name);
    const secondaryRegistration = secondaryName ? register(secondaryName) : undefined;
    const correctRegistration = correctName ? register(correctName) : undefined;
    const primaryError = getFieldState(name, primaryFormState).error?.message;
    const secondaryError = secondaryName
        ? getFieldState(secondaryName, secondaryFormState).error?.message
        : undefined;

    const moveFromDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const source = Number(event.dataTransfer.getData("text/plain"));
        if (Number.isInteger(source) && source !== index) onMove?.(source, index);
    };

    return (
        <div
            draggable={!disabled && Boolean(onMove)}
            onDragStart={(event) => {
                event.dataTransfer.setData("text/plain", String(index));
                event.dataTransfer.effectAllowed = "move";
            }}
            onDragOver={(event) => event.preventDefault()}
            onDrop={moveFromDrop}
            className={cn(
                "grid gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md transition-colors duration-state-change ease-state-change",
                disabled && "opacity-40",
                className,
            )}
        >
            <div className="flex flex-wrap items-start gap-gutter-md">
                <InputField
                    {...primaryRegistration}
                    id={`${generatedId}-primary`}
                    label={label}
                    disabled={disabled}
                    error={primaryError}
                    className="min-w-0"
                />
                {secondaryName && secondaryRegistration && (
                    <InputField
                        {...secondaryRegistration}
                        id={`${generatedId}-secondary`}
                        label={secondaryLabel}
                        disabled={disabled}
                        error={secondaryError}
                        className="min-w-0"
                    />
                )}
                {correctName && correctRegistration && (
                    <Checkbox
                        {...correctRegistration}
                        id={`${generatedId}-correct`}
                        label={correctLabel}
                        disabled={disabled}
                        className="mt-gutter-lg"
                    />
                )}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-gutter-sm">
                {onMove && (
                    <>
                        <button
                            type="button"
                            aria-label={`Di chuyển ${label} lên`}
                            disabled={disabled || isFirst}
                            onClick={() => onMove(index, index - 1)}
                            className="inline-flex min-h-10 items-center justify-center rounded-default border border-outline-variant bg-surface-container-lowest px-gutter-sm text-label-md text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Lên
                        </button>
                        <button
                            type="button"
                            aria-label={`Di chuyển ${label} xuống`}
                            disabled={disabled || isLast}
                            onClick={() => onMove(index, index + 1)}
                            className="inline-flex min-h-10 items-center justify-center rounded-default border border-outline-variant bg-surface-container-lowest px-gutter-sm text-label-md text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Xuống
                        </button>
                    </>
                )}
                <button
                    type="button"
                    disabled={disabled}
                    onClick={onRemove}
                    className="inline-flex min-h-10 items-center justify-center rounded-default border border-error px-gutter-md text-label-lg text-error transition-colors duration-state-change ease-state-change hover:bg-error-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Xóa
                </button>
            </div>
        </div>
    );
}
