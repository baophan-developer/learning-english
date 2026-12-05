import { cn } from "@/shared/lib/cn";

export interface AvatarProps {
    initials: string;
    size?: "small" | "medium" | "large";
    label?: string;
}

const sizeClasses: Record<NonNullable<AvatarProps["size"]>, string> = {
    small: "size-8 text-label-md",
    medium: "size-10 text-label-lg",
    large: "size-12 text-title-md",
};

export function Avatar({ initials, label, size = "medium" }: AvatarProps) {
    return (
        <span
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-full bg-primary text-on-primary",
                sizeClasses[size],
            )}
        >
            {initials}
        </span>
    );
}
