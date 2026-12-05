import {
    cloneElement,
    isValidElement,
    useId,
    useState,
    type ComponentPropsWithoutRef,
    type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";

export interface TooltipProps extends Omit<
    ComponentPropsWithoutRef<"span">,
    "children" | "title"
> {
    label: string;
    children: ReactNode;
    placement?: "top" | "right" | "bottom" | "left";
}

interface TooltipChildProps {
    "aria-describedby"?: string;
    href?: string;
    tabIndex?: number;
}

const placementClasses: Record<NonNullable<TooltipProps["placement"]>, string> = {
    top: "bottom-full left-1/2 mb-gutter-xs -translate-x-1/2",
    right: "left-full top-1/2 ml-gutter-xs -translate-y-1/2",
    bottom: "left-1/2 top-full mt-gutter-xs -translate-x-1/2",
    left: "right-full top-1/2 mr-gutter-xs -translate-y-1/2",
};

export function Tooltip({
    children,
    className,
    label,
    placement = "top",
    ...spanProps
}: TooltipProps) {
    const generatedId = useId();
    const [visible, setVisible] = useState(false);
    const focusableChild =
        isValidElement<TooltipChildProps>(children) &&
        ((typeof children.type === "string" &&
            (["button", "input", "select", "textarea", "summary"].includes(
                children.type,
            ) ||
                (children.type === "a" && Boolean(children.props.href)))) ||
            (children.props.tabIndex !== undefined && children.props.tabIndex >= 0));
    const trigger = focusableChild
        ? cloneElement(children, {
              "aria-describedby": [children.props["aria-describedby"], generatedId]
                  .filter(Boolean)
                  .join(" "),
          })
        : children;

    return (
        <span
            {...spanProps}
            tabIndex={focusableChild ? undefined : 0}
            aria-describedby={focusableChild ? undefined : generatedId}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
            onFocus={() => setVisible(true)}
            onBlur={() => setVisible(false)}
            onKeyDown={(event) => {
                if (event.key === "Escape") setVisible(false);
            }}
            className={cn("relative inline-flex outline-none", className)}
        >
            {trigger}
            <span
                id={generatedId}
                role="tooltip"
                hidden={!visible}
                className={cn(
                    "absolute z-40 whitespace-nowrap rounded-sm bg-inverse-surface px-gutter-sm py-gutter-xs text-label-sm text-inverse-on-surface shadow-subtle",
                    placementClasses[placement],
                )}
            >
                {label}
            </span>
        </span>
    );
}
