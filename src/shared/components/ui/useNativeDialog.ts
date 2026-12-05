import { useCallback, useEffect, useRef } from "react";

export function useNativeDialog(open: boolean, onClose: () => void) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!open || !dialog) return;

        const previousOverflow = document.body.style.overflow;
        const previouslyFocused = document.activeElement;
        dialog.showModal();
        document.body.style.overflow = "hidden";

        return () => {
            if (dialog.open) dialog.close();
            document.body.style.overflow = previousOverflow;
            if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
        };
    }, [open]);

    const closeDialog = useCallback(() => {
        const dialog = dialogRef.current;
        if (dialog?.open) dialog.close();
        onClose();
    }, [onClose]);

    return { dialogRef, closeDialog };
}
