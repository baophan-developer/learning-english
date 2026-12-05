import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { FiX } from "react-icons/fi";
import { cn } from "@/shared/lib/cn";
import { useNativeDialog } from "../useNativeDialog";

export interface DrawerProps extends Omit<
    ComponentPropsWithoutRef<"dialog">,
    "children" | "onClose" | "open" | "title"
> {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: ReactNode;
    side?: "left" | "right";
    footer?: ReactNode;
}

const sideClasses: Record<NonNullable<DrawerProps["side"]>, string> = {
    left: "fixed inset-y-0 left-0 m-0 h-screen max-h-screen w-full max-w-md rounded-l-none rounded-r-lg border-y-0 border-l-0",
    right: "fixed inset-y-0 right-0 m-0 h-screen max-h-screen w-full max-w-md rounded-r-none rounded-l-lg border-y-0 border-r-0",
};

export function Drawer({
    children,
    className,
    description,
    footer,
    onClose,
    open,
    side = "right",
    title,
    ...dialogProps
}: DrawerProps) {
    const generatedId = useId();
    const titleId = `${generatedId}-title`;
    const descriptionId = `${generatedId}-description`;
    const { closeDialog, dialogRef } = useNativeDialog(open, onClose);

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
                if (event.target === event.currentTarget) closeDialog();
            }}
            className={cn(
                "overflow-y-auto border border-outline-variant bg-surface-container-lowest p-gutter-lg text-on-surface shadow-subtle backdrop:bg-scrim/40",
                sideClasses[side],
                className,
            )}
        >
            <header className="mb-gutter-md flex items-start justify-between gap-gutter-md">
                <div className="grid gap-gutter-xs">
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
                <button
                    type="button"
                    aria-label="Đóng ngăn"
                    onClick={closeDialog}
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-default text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    <FiX aria-hidden="true" className="size-5" />
                </button>
            </header>
            <div className="text-body-md">{children}</div>
            {footer && <footer className="mt-gutter-lg">{footer}</footer>}
        </dialog>
    );
}
