import { TableKit } from "@tiptap/extension-table";
import Image from "@tiptap/extension-image";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyleKit } from "@tiptap/extension-text-style";
import { CharacterCount, Placeholder } from "@tiptap/extensions";
import type { Extensions } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

export interface RichTextExtensionOptions {
    placeholder?: string;
    maxLength?: number;
}

function isAllowedLink(uri: string, context: { defaultProtocol: string }): boolean {
    const trimmedUri = uri.trim();
    const candidate = /^[a-z][a-z\d+.-]*:/i.test(trimmedUri)
        ? trimmedUri
        : `${context.defaultProtocol}://${trimmedUri}`;

    try {
        const parsedUri = new URL(candidate);
        if (parsedUri.protocol === "mailto:") return Boolean(parsedUri.pathname);
        return (
            (parsedUri.protocol === "http:" || parsedUri.protocol === "https:") &&
            Boolean(parsedUri.hostname)
        );
    } catch {
        return false;
    }
}

export function createRichTextExtensions({
    maxLength,
    placeholder = "Nhập nội dung bài học…",
}: RichTextExtensionOptions = {}): Extensions {
    return [
        StarterKit.configure({
            heading: {
                levels: [1, 2, 3, 4],
            },
            link: {
                openOnClick: false,
                defaultProtocol: "https",
                isAllowedUri: isAllowedLink,
                HTMLAttributes: {
                    target: "_blank",
                    rel: "noopener noreferrer",
                },
            },
        }),
        TableKit.configure({
            table: {
                resizable: true,
            },
        }),
        Image.configure({
            allowBase64: true,
            HTMLAttributes: {
                loading: "lazy",
            },
        }),
        TextStyleKit,
        Highlight.configure({ multicolor: true }),
        TextAlign.configure({
            types: ["heading", "paragraph"],
            alignments: ["left", "center", "right", "justify"],
        }),
        Placeholder.configure({ placeholder }),
        CharacterCount.configure({
            limit: maxLength,
            autoTrim: false,
        }),
    ];
}
