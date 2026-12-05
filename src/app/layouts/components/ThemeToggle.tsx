import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { Button } from "@/shared/components/ui";

export function ThemeToggle() {
    const [isDark, setIsDark] = useState(() =>
        document.documentElement.classList.contains("dark"),
    );
    const Icon = isDark ? FiSun : FiMoon;

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDark);
    }, [isDark]);

    return (
        <Button
            type="button"
            variant="transparent"
            aria-label={`Chuyển sang giao diện ${isDark ? "sáng" : "tối"}`}
            aria-pressed={isDark}
            onClick={() => setIsDark((current) => !current)}
            className="min-h-10 gap-gutter-xs px-gutter-sm text-label-md"
        >
            <Icon aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">{isDark ? "Sáng" : "Tối"}</span>
        </Button>
    );
}
