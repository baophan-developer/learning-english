import { useEffect, useState } from "react";
import { FiLoader } from "react-icons/fi";

export interface PageLoaderProps {
    delayMs?: number;
    fullScreen?: boolean;
    label?: string;
}

export function PageLoader({
    delayMs = 150,
    fullScreen = false,
    label = "Đang tải…",
}: PageLoaderProps) {
    const [elapsedDelayForMs, setElapsedDelayForMs] = useState<number | null>(null);

    useEffect(() => {
        if (delayMs <= 0) return;

        const timerId = window.setTimeout(() => setElapsedDelayForMs(delayMs), delayMs);
        return () => window.clearTimeout(timerId);
    }, [delayMs]);

    const visible = delayMs <= 0 || elapsedDelayForMs === delayMs;
    if (!visible) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className={`grid place-items-center gap-gutter-sm text-on-surface-variant ${
                fullScreen ? "min-h-screen" : "min-h-32"
            }`}
        >
            <FiLoader aria-hidden="true" className="size-6 motion-safe:animate-spin" />
            <span>{label}</span>
        </div>
    );
}
