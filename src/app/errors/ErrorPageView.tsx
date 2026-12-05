import { useEffect, useRef, type ReactNode } from "react";
import { FiAlertCircle } from "react-icons/fi";
import type { IconType } from "react-icons";

export interface ErrorPageViewProps {
    title: string;
    description: string;
    icon?: IconType;
    actions?: ReactNode;
    details?: ReactNode;
}

export function ErrorPageView({
    actions,
    description,
    details,
    icon: Icon = FiAlertCircle,
    title,
}: ErrorPageViewProps) {
    const headingRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        headingRef.current?.focus();
    }, []);

    return (
        <section className="mx-auto grid min-h-96 max-w-prose content-center justify-items-center gap-gutter-md text-center">
            <Icon aria-hidden="true" className="size-12 text-error" />
            <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-serif text-headline-lg text-on-surface outline-none"
            >
                {title}
            </h1>
            <p className="text-body-md text-on-surface-variant">{description}</p>
            {actions && (
                <div className="flex flex-wrap justify-center gap-gutter-sm">
                    {actions}
                </div>
            )}
            {details}
        </section>
    );
}
