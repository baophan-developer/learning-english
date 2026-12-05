import { useEffect, useMemo } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { cn } from "@/shared/lib/cn";
import { richTextContentClassName } from "../contentStyles";
import { createRichTextExtensions } from "../extensions";

export interface RichTextViewerProps {
    html: string;
    className?: string;
}

export function RichTextViewer({ className, html }: RichTextViewerProps) {
    const extensions = useMemo(() => createRichTextExtensions(), []);
    const editor = useEditor({
        extensions,
        content: html || "",
        editable: false,
        injectCSS: false,
        editorProps: {
            attributes: {
                class: richTextContentClassName,
                "aria-label": "Nội dung bài học",
            },
        },
    });

    useEffect(() => {
        if (!editor) return;
        const currentHtml = editor.isEmpty ? "" : editor.getHTML();
        if (currentHtml !== html) {
            editor.commands.setContent(html || "", { emitUpdate: false });
        }
    }, [editor, html]);

    return (
        <div className={cn("overflow-x-auto", className)}>
            <EditorContent editor={editor} />
        </div>
    );
}
