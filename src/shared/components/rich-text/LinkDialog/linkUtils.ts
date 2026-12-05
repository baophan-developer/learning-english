export function normalizeAllowedLink(value: string): string | undefined {
    const trimmedValue = value.trim();
    if (!trimmedValue) return undefined;

    const candidate = /^[a-z][a-z\d+.-]*:/i.test(trimmedValue)
        ? trimmedValue
        : `https://${trimmedValue}`;

    try {
        const parsedUrl = new URL(candidate);
        if (parsedUrl.protocol === "mailto:")
            return parsedUrl.pathname ? candidate : undefined;
        if (
            (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") &&
            parsedUrl.hostname
        ) {
            return candidate;
        }
    } catch {
        return undefined;
    }

    return undefined;
}
