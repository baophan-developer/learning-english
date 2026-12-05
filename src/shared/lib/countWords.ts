export function countWords(text: string): number {
    const normalizedText = text.normalize("NFC").trim();
    return normalizedText ? normalizedText.split(/\s+/u).length : 0;
}
