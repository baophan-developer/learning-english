export function normalizeName(value: string): string {
    const characters = Array.from(value.normalize("NFC"), (character) => {
        const codePoint = character.codePointAt(0) ?? 0;
        return isControlCodePoint(codePoint) ? " " : character;
    });

    return characters.join("").replace(/\s+/g, " ").trim();
}

function isControlCodePoint(codePoint: number): boolean {
    return codePoint <= 0x1f || (codePoint >= 0x7f && codePoint <= 0x9f);
}
