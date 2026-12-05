import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { FiMoreVertical } from "react-icons/fi";
import type { IconType } from "react-icons";
import { cn } from "@/shared/lib/cn";

export interface DropdownMenuItem {
    label: string;
    onSelect: () => void;
    disabled?: boolean;
    destructive?: boolean;
    icon?: IconType;
}

export interface DropdownMenuProps {
    items: DropdownMenuItem[];
    label?: string;
    className?: string;
}

export function DropdownMenu({
    className,
    items,
    label = "Tùy chọn",
}: DropdownMenuProps) {
    const generatedId = useId();
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        containerRef.current
            ?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')
            ?.focus();

        const closeOnOutsideInteraction = (event: PointerEvent | FocusEvent) => {
            if (
                event.target instanceof Node &&
                !containerRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", closeOnOutsideInteraction);
        document.addEventListener("focusin", closeOnOutsideInteraction);
        return () => {
            document.removeEventListener("pointerdown", closeOnOutsideInteraction);
            document.removeEventListener("focusin", closeOnOutsideInteraction);
        };
    }, [open]);

    const closeMenu = (restoreFocus = false) => {
        setOpen(false);
        if (restoreFocus) triggerRef.current?.focus();
    };

    const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const enabledItems = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
                '[role="menuitem"]:not(:disabled)',
            ),
        );
        const currentIndex = enabledItems.indexOf(event.target as HTMLButtonElement);
        let nextIndex = currentIndex;

        if (event.key === "ArrowDown")
            nextIndex = (currentIndex + 1) % enabledItems.length;
        if (event.key === "ArrowUp")
            nextIndex = (currentIndex - 1 + enabledItems.length) % enabledItems.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = enabledItems.length - 1;

        if (event.key === "Escape") {
            event.preventDefault();
            closeMenu(true);
        } else if (nextIndex !== currentIndex && enabledItems[nextIndex]) {
            event.preventDefault();
            enabledItems[nextIndex].focus();
        }
    };

    return (
        <div ref={containerRef} className={cn("relative inline-flex", className)}>
            <button
                ref={triggerRef}
                type="button"
                aria-label={label}
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={`${generatedId}-menu`}
                title={label}
                onClick={() => setOpen((current) => !current)}
                onKeyDown={(event) => {
                    if (event.key === "ArrowDown" && !open) {
                        event.preventDefault();
                        setOpen(true);
                    }
                }}
                className="inline-flex size-10 items-center justify-center rounded-default text-on-surface-variant transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                <FiMoreVertical aria-hidden="true" className="size-5" />
            </button>
            {open && (
                <div
                    id={`${generatedId}-menu`}
                    role="menu"
                    aria-label={label}
                    onKeyDown={handleMenuKeyDown}
                    className="absolute right-0 top-full z-20 mt-gutter-xs grid min-w-48 gap-gutter-xs rounded-default border border-outline-variant bg-surface-container-lowest p-gutter-xs shadow-subtle"
                >
                    {items.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <button
                                key={`${item.label}-${index}`}
                                type="button"
                                role="menuitem"
                                disabled={item.disabled}
                                onClick={() => {
                                    item.onSelect();
                                    closeMenu(true);
                                }}
                                className={cn(
                                    "flex min-h-10 items-center gap-gutter-sm rounded-sm px-gutter-sm text-left text-label-lg text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
                                    item.destructive && "text-error",
                                )}
                            >
                                {Icon && (
                                    <Icon
                                        aria-hidden="true"
                                        className="size-4 shrink-0"
                                    />
                                )}
                                {item.label}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
