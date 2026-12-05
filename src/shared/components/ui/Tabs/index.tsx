import {
    useId,
    useState,
    type ComponentPropsWithoutRef,
    type KeyboardEvent,
    type ReactNode,
} from "react";
import { cn } from "@/shared/lib/cn";

export interface TabsItem {
    value: string;
    label: string;
    content: ReactNode;
    disabled?: boolean;
}

export interface TabsProps extends Omit<ComponentPropsWithoutRef<"div">, "defaultValue"> {
    items: TabsItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    label?: string;
}

export function Tabs({
    className,
    defaultValue,
    items,
    label = "Nội dung",
    onValueChange,
    value,
    ...divProps
}: TabsProps) {
    const generatedId = useId();
    const firstEnabledValue = items.find((item) => !item.disabled)?.value ?? "";
    const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabledValue);
    const requestedValue = value ?? internalValue;
    const selectedItem =
        items.find((item) => item.value === requestedValue && !item.disabled) ??
        items.find((item) => !item.disabled);

    const selectTab = (nextValue: string) => {
        if (value === undefined) setInternalValue(nextValue);
        onValueChange?.(nextValue);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const enabledTabs = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
                '[role="tab"]:not(:disabled)',
            ),
        );
        const currentIndex = enabledTabs.indexOf(event.target as HTMLButtonElement);
        let nextIndex = currentIndex;

        if (event.key === "ArrowRight")
            nextIndex = (currentIndex + 1) % enabledTabs.length;
        if (event.key === "ArrowLeft")
            nextIndex = (currentIndex - 1 + enabledTabs.length) % enabledTabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = enabledTabs.length - 1;

        if (nextIndex !== currentIndex && enabledTabs[nextIndex]) {
            event.preventDefault();
            const nextTab = enabledTabs[nextIndex];
            nextTab.focus();
            selectTab(nextTab.dataset.value ?? "");
        }
    };

    return (
        <div {...divProps} className={cn("grid gap-gutter-md", className)}>
            <div
                role="tablist"
                aria-label={label}
                aria-orientation="horizontal"
                onKeyDown={handleKeyDown}
                className="flex flex-wrap gap-gutter-xs border-b border-outline-variant"
            >
                {items.map((item) => {
                    const selected = item.value === selectedItem?.value;
                    return (
                        <button
                            key={item.value}
                            id={`${generatedId}-tab-${item.value}`}
                            type="button"
                            role="tab"
                            data-value={item.value}
                            aria-selected={selected}
                            aria-controls={`${generatedId}-panel`}
                            tabIndex={selected ? 0 : -1}
                            disabled={item.disabled}
                            onClick={() => selectTab(item.value)}
                            className={cn(
                                "min-h-10 border-b-2 border-transparent px-gutter-md text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
                                selected && "border-primary text-primary",
                            )}
                        >
                            {item.label}
                        </button>
                    );
                })}
            </div>
            {selectedItem && (
                <div
                    id={`${generatedId}-panel`}
                    role="tabpanel"
                    aria-labelledby={`${generatedId}-tab-${selectedItem.value}`}
                    tabIndex={0}
                    className="min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    {selectedItem.content}
                </div>
            )}
        </div>
    );
}
