const blockTags = new Set([
    "ADDRESS",
    "BLOCKQUOTE",
    "DIV",
    "H1",
    "H2",
    "H3",
    "H4",
    "H5",
    "H6",
    "LI",
    "OL",
    "P",
    "PRE",
    "UL",
]);

function extractText(node: Node): string {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return "";

    const element = node as Element;
    if (element.matches("script, style, template")) return "";
    if (element.tagName === "BR") return "\n";

    const content = Array.from(element.childNodes, extractText).join("");
    return blockTags.has(element.tagName) ? `\n${content}\n` : content;
}

export function htmlToPlainText(html: string): string {
    if (!html) return "";

    const parsedDocument = new DOMParser().parseFromString(html, "text/html");
    return extractText(parsedDocument.body)
        .normalize("NFC")
        .replace(/\u00a0/g, " ")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n[ \t]+/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}
