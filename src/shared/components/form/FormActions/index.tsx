import { cn } from "@/shared/lib/cn";

export interface FormActionsProps {
    onCancel?: () => void;
    isSubmitting?: boolean;
    disabled?: boolean;
    submitLabel?: string;
    cancelLabel?: string;
    submittingLabel?: string;
    position?: "sticky" | "static";
    className?: string;
}

const positionClassNames: Record<NonNullable<FormActionsProps["position"]>, string> = {
    sticky: "sticky bottom-0",
    static: "relative",
};

export function FormActions({
    cancelLabel = "Hủy",
    className,
    disabled = false,
    isSubmitting = false,
    onCancel,
    position = "sticky",
    submitLabel = "Lưu template",
    submittingLabel = "Đang lưu…",
}: FormActionsProps) {
    return (
        <div
            className={cn(
                positionClassNames[position],
                "z-10 flex flex-wrap items-center justify-end gap-gutter-sm border-t border-outline-variant bg-surface/95 px-page-margin py-gutter-md backdrop-blur",
                className,
            )}
        >
            {onCancel && (
                <button
                    type="button"
                    onClick={onCancel}
                    disabled={disabled || isSubmitting}
                    className="inline-flex min-h-12 items-center justify-center rounded-default border border-outline-variant bg-surface-container-lowest px-gutter-lg text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                >
                    {cancelLabel}
                </button>
            )}
            <button
                type="submit"
                disabled={disabled || isSubmitting}
                className="inline-flex min-h-12 items-center justify-center rounded-default bg-primary px-gutter-lg text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-40"
            >
                {isSubmitting ? submittingLabel : submitLabel}
            </button>
        </div>
    );
}
