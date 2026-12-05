import { normalizeTemplateTitle } from "./normalizeTemplateTitle";

export function makeCopyTitle(title: string, takenTitles: readonly string[]): string {
    const taken = new Set(takenTitles.map(normalizeTemplateTitle));
    const base = title.trim() || "Template";
    let suffixNumber = 1;

    while (true) {
        const suffix = suffixNumber === 1 ? " (bản sao)" : ` (bản sao ${suffixNumber})`;
        const shortenedBase = base.slice(0, Math.max(0, 120 - suffix.length)).trimEnd();
        const candidate = `${shortenedBase}${suffix}`;
        if (!taken.has(normalizeTemplateTitle(candidate))) return candidate;
        suffixNumber += 1;
    }
}
