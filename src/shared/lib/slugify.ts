export function slugify(text: string): string {
    const slug = text
        .normalize("NFD")
        .replace(/đ/gi, "d")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60)
        .replace(/-+$/g, "");

    return slug || "template";
}
