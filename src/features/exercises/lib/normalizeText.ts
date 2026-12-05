export function normalizeText(value: string, caseSensitive = false): string {
    const normalized = value.normalize("NFC").trim().replace(/\s+/gu, " ");
    return caseSensitive ? normalized : normalized.toLocaleLowerCase("vi");
}
