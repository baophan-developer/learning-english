const commonUnaccentedVietnameseWords = new Set([
    "ban",
    "bai",
    "chao",
    "cho",
    "co",
    "cua",
    "duoc",
    "hoc",
    "khong",
    "la",
    "mot",
    "nay",
    "nhung",
    "ta",
    "tap",
    "toi",
    "tu",
    "va",
    "viet",
    "xin",
]);

const vietnameseLetters =
    /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/iu;

export function detectLanguages(text: string): string {
    const normalizedText = text.normalize("NFC");
    if (!/\p{L}/u.test(normalizedText)) return "";

    const words = normalizedText.match(/\p{L}+/gu) ?? [];
    const hasVietnameseDiacritics = vietnameseLetters.test(normalizedText);
    const likelyEnglishWords = words.filter(
        (word) =>
            /^[a-z]{3,}$/i.test(word) &&
            !commonUnaccentedVietnameseWords.has(word.toLocaleLowerCase("vi")),
    );

    if (hasVietnameseDiacritics && likelyEnglishWords.length > 0) {
        return "Tiếng Việt & Tiếng Anh";
    }
    if (hasVietnameseDiacritics) return "Tiếng Việt";

    // This small vocabulary is a UI hint, not reliable language identification.
    if (
        words.length > 0 &&
        words.every((word) =>
            commonUnaccentedVietnameseWords.has(word.toLocaleLowerCase("vi")),
        )
    ) {
        return "Tiếng Việt";
    }

    return "Tiếng Anh";
}
