import {
    useEffect,
    useId,
    useRef,
    useState,
    type ComponentPropsWithoutRef,
    type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";

export interface PopoverProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
    trigger: ReactNode;
    label: string;
    children: ReactNode;
    placement?: "top" | "right" | "bottom" | "left";
}

const placementClasses: Record<NonNullable<PopoverProps["placement"]>, string> = {
    top: "bottom-full left-0 mb-gutter-sm",
    right: "left-full top-0 ml-gutter-sm",
    bottom: "left-0 top-full mt-gutter-sm",
    left: "right-full top-0 mr-gutter-sm",
};

export function Popover({
    children,
    className,
    label,
    placement = "bottom",
    trigger,
    ...divProps
}: PopoverProps) {
    const generatedId = useId();
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return;

        const closeOnOutsideClick = (event: PointerEvent) => {
            if (
                event.target instanceof Node &&
                !containerRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("pointerdown", closeOnOutsideClick);
        return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
    }, [open]);

    const closePopover = () => {
        setOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <div
            {...divProps}
            ref={containerRef}
            className={cn("relative inline-flex", className)}
            onKeyDown={(event) => {
                if (event.key === "Escape" && open) {
                    event.preventDefault();
                    closePopover();
                }
            }}
        >
            <button
                ref={triggerRef}
                type="button"
                aria-expanded={open}
                aria-haspopup="dialog"
                aria-controls={`${generatedId}-popover`}
                onClick={() => setOpen((current) => !current)}
                className="inline-flex min-h-10 items-center justify-center rounded-default px-gutter-md text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
                {trigger}
            </button>
            {open && (
                <div
                    id={`${generatedId}-popover`}
                    role="dialog"
                    aria-label={label}
                    className={cn(
                        "absolute z-30 min-w-48 rounded-default border border-outline-variant bg-surface-container-lowest p-gutter-md text-on-surface shadow-subtle",
                        placementClasses[placement],
                    )}
                >
                    {children}
                </div>
            )}
        </div>
    );
}
