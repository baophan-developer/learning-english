import { FiLoader } from "react-icons/fi";
import { cn } from "@/shared/lib/cn";

export type SpinnerSize = "small" | "medium" | "large";

export interface SpinnerProps {
    label?: string;
    size?: SpinnerSize;
    className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
    small: "size-4",
    medium: "size-6",
    large: "size-8",
};

export function Spinner({
    className,
    label = "Đang tải",
    size = "medium",
}: SpinnerProps) {
    return (
        <span
            role="status"
            aria-label={label}
            className={cn("inline-flex items-center", className)}
        >
            <FiLoader
                aria-hidden="true"
                className={cn(sizeClasses[size], "motion-safe:animate-spin")}
            />
        </span>
    );
}
