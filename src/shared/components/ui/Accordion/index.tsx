import { useId, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "@/shared/lib/cn";

export interface AccordionItem {
    value: string;
    title: string;
    content: ReactNode;
    disabled?: boolean;
}

export interface AccordionProps extends Omit<
    ComponentPropsWithoutRef<"div">,
    "defaultValue" | "title"
> {
    items: AccordionItem[];
    defaultOpen?: string[];
    multiple?: boolean;
    label?: string;
}

export function Accordion({
    className,
    defaultOpen = [],
    items,
    label = "Nội dung có thể thu gọn",
    multiple = false,
    ...divProps
}: AccordionProps) {
    const generatedId = useId();
    const [openItems, setOpenItems] = useState(defaultOpen);

    const toggleItem = (value: string) => {
        setOpenItems((current) => {
            if (current.includes(value)) return current.filter((item) => item !== value);
            return multiple ? [...current, value] : [value];
        });
    };

    return (
        <div
            {...divProps}
            aria-label={label}
            className={cn(
                "grid divide-y divide-outline-variant rounded-default border border-outline-variant",
                className,
            )}
        >
            {items.map((item) => {
                const open = openItems.includes(item.value) && !item.disabled;
                const headingId = `${generatedId}-heading-${item.value}`;
                const panelId = `${generatedId}-panel-${item.value}`;

                return (
                    <section key={item.value}>
                        <h3>
                            <button
                                id={headingId}
                                type="button"
                                aria-expanded={open}
                                aria-controls={panelId}
                                disabled={item.disabled}
                                onClick={() => toggleItem(item.value)}
                                className="flex min-h-12 w-full items-center justify-between gap-gutter-md px-gutter-md text-left text-label-lg text-on-surface hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                {item.title}
                                <FiChevronDown
                                    aria-hidden="true"
                                    className={cn(
                                        "size-5 shrink-0 transition-transform duration-state-change ease-state-change",
                                        open && "rotate-180",
                                    )}
                                />
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={headingId}
                            hidden={!open}
                            className="px-gutter-md pb-gutter-md text-body-md text-on-surface-variant"
                        >
                            {item.content}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
