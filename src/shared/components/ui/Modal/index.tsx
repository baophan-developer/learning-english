import {
    useEffect,
    useId,
    type ComponentPropsWithoutRef,
    type ReactNode,
    type RefObject,
} from "react";
import { FiX } from "react-icons/fi";
import type { IconType } from "react-icons";
import { Button } from "../Button";
import { cn } from "@/shared/lib/cn";
import { useNativeDialog } from "../useNativeDialog";

export interface ModalConfirmAction {
    label: string;
    onConfirm: () => void;
    destructive?: boolean;
    loading?: boolean;
}

export interface ModalProps extends Omit<
    ComponentPropsWithoutRef<"dialog">,
    "children" | "onClose" | "open" | "title"
> {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    confirm?: ModalConfirmAction;
    closeOnBackdrop?: boolean;
    closeDisabled?: boolean;
    closeLabel?: string;
    dismissible?: boolean;
    icon?: IconType;
    initialFocusRef?: RefObject<HTMLElement | null>;
    size?: "small" | "medium" | "large";
}

const sizeClasses: Record<NonNullable<ModalProps["size"]>, string> = {
    small: "max-w-sm",
    medium: "max-w-xl",
    large: "max-w-3xl",
};

export function Modal({
    children,
    className,
    closeOnBackdrop = true,
    closeDisabled = false,
    closeLabel = "Đóng cửa sổ",
    dismissible = true,
    confirm,
    description,
    footer,
    icon: HeaderIcon,
    initialFocusRef,
    onClose,
    open,
    size = "medium",
    title,
    ...dialogProps
}: ModalProps) {
    const generatedId = useId();
    const titleId = `${generatedId}-title`;
    const descriptionId = `${generatedId}-description`;
    const { closeDialog: nativeCloseDialog, dialogRef } = useNativeDialog(open, onClose);
    const closeDialog = () => {
        if (dismissible && !closeDisabled) nativeCloseDialog();
    };

    useEffect(() => {
        if (open) initialFocusRef?.current?.focus();
    }, [initialFocusRef, open]);

    return (
        <dialog
            {...dialogProps}
            ref={dialogRef}
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            aria-modal="true"
            onCancel={(event) => {
                event.preventDefault();
                closeDialog();
            }}
            onClick={(event) => {
                if (
                    dismissible &&
                    !closeDisabled &&
                    closeOnBackdrop &&
                    event.target === event.currentTarget
                )
                    closeDialog();
            }}
            className={cn(
                "m-auto w-11/12 max-h-screen overflow-y-auto rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg text-on-surface shadow-subtle backdrop:bg-scrim/40",
                sizeClasses[size],
                className,
            )}
        >
            <header className="mb-gutter-md flex items-start justify-between gap-gutter-md">
                <div className="flex min-w-0 items-start gap-gutter-md">
                    {HeaderIcon && (
                        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md bg-secondary-container text-primary">
                            <HeaderIcon aria-hidden="true" className="size-6" />
                        </span>
                    )}
                    <div className="grid min-w-0 gap-gutter-xs">
                        <h2 id={titleId} className="font-serif text-headline-md">
                            {title}
                        </h2>
                        {description && (
                            <p
                                id={descriptionId}
                                className="text-body-sm text-on-surface-variant"
                            >
                                {description}
                            </p>
                        )}
                    </div>
                </div>
                {dismissible && (
                    <button
                        type="button"
                        aria-label={closeLabel}
                        disabled={closeDisabled}
                        onClick={closeDialog}
                        className="inline-flex size-10 shrink-0 items-center justify-center rounded-default text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <FiX aria-hidden="true" className="size-5" />
                    </button>
                )}
            </header>
            <div className="text-body-md">{children}</div>
            {(footer || confirm) && (
                <footer className="mt-gutter-lg flex flex-wrap justify-end gap-gutter-sm">
                    {footer ??
                        (confirm && (
                            <>
                                <Button variant="outline" onClick={closeDialog}>
                                    Hủy
                                </Button>
                                <Button
                                    variant={confirm.destructive ? "danger" : "primary"}
                                    loading={confirm.loading}
                                    onClick={() => {
                                        confirm.onConfirm();
                                        closeDialog();
                                    }}
                                >
                                    {confirm.label}
                                </Button>
                            </>
                        ))}
                </footer>
            )}
        </dialog>
    );
}
