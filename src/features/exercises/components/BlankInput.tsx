import { useId, type ComponentPropsWithRef } from "react";
import { cn } from "@/shared/lib/cn";

export interface BlankInputProps extends Omit<ComponentPropsWithRef<"input">, "type"> {
    status?: "idle" | "correct" | "incorrect";
    feedback?: string;
}

const statusClassNames: Record<NonNullable<BlankInputProps["status"]>, string> = {
    idle: "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-outline focus-visible:outline-primary",
    correct:
        "border-primary bg-primary-container/20 text-on-primary-container focus-visible:outline-primary",
    incorrect:
        "border-error bg-error-container text-on-error-container focus-visible:outline-error",
};

const defaultFeedback: Record<
    Exclude<NonNullable<BlankInputProps["status"]>, "idle">,
    string
> = {
    correct: "Đáp án chính xác.",
    incorrect: "Đáp án chưa chính xác.",
};

export function BlankInput({
    className,
    disabled,
    feedback,
    id,
    status = "idle",
    ...inputProps
}: BlankInputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const feedbackId = `${inputId}-feedback`;
    const message = status === "idle" ? undefined : (feedback ?? defaultFeedback[status]);
    const describedBy = [inputProps["aria-describedby"], message && feedbackId]
        .filter(Boolean)
        .join(" ");

    return (
        <span className="inline-flex max-w-full flex-wrap items-center gap-gutter-xs">
            <input
                {...inputProps}
                id={inputId}
                type="text"
                disabled={disabled}
                placeholder={inputProps.placeholder ?? "Điền từ…"}
                autoComplete={inputProps.autoComplete ?? "off"}
                autoCapitalize={inputProps.autoCapitalize ?? "off"}
                spellCheck={inputProps.spellCheck ?? false}
                aria-invalid={status === "incorrect" ? true : inputProps["aria-invalid"]}
                aria-describedby={describedBy || undefined}
                className={cn(
                    "inline-flex min-h-10 w-32 rounded-default border px-gutter-sm py-gutter-xs font-sans text-body-md transition-colors duration-state-change ease-state-change placeholder:text-on-surface-variant/70 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40",
                    statusClassNames[status],
                    className,
                )}
            />
            {message && (
                <span
                    id={feedbackId}
                    role="status"
                    className={cn(
                        "inline-flex min-h-10 items-center gap-gutter-xs text-body-sm",
                        status === "correct" ? "text-primary" : "text-error",
                    )}
                >
                    <span
                        aria-hidden="true"
                        className={cn(
                            "inline-flex size-5 shrink-0 items-center justify-center rounded-full text-label-sm",
                            status === "correct"
                                ? "bg-secondary-container text-on-secondary-container"
                                : "bg-error-container text-on-error-container",
                        )}
                    >
                        {status === "correct" ? "✓" : "!"}
                    </span>
                    {message}
                </span>
            )}
        </span>
    );
}
