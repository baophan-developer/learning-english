import type { Template } from "../types";
import { slugify } from "@/shared/lib/slugify";

export function buildExportFilename(
    selected: readonly Template[],
    now: Date = new Date(),
): string {
    if (selected.length === 1) return `${slugify(selected[0].title)}.json`;

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `hoc-lieu-templates-${year}${month}${day}.json`;
}
