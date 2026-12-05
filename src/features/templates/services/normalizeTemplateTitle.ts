export function normalizeTemplateTitle(title: string): string {
    return title.normalize("NFC").trim().replace(/\s+/g, " ").toLowerCase();
}
