import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { Skeleton } from "@/shared/components/ui";
import { cn } from "@/shared/lib/cn";
import { richTextContentClassName } from "../contentStyles";
import { createRichTextExtensions } from "../extensions";
import { Toolbar } from "../Toolbar";

export interface RichTextEditorProps {
    value: string;
    onChange: (html: string) => void;
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    maxLength?: number;
    className?: string;
    contentClassName?: string;
    toolbar?: "full" | "basic";
    status?: ReactNode;
    id?: string;
    "aria-label"?: string;
    "aria-describedby"?: string;
}

export function RichTextEditor({
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel = "Nội dung bài học",
    className,
    contentClassName,
    disabled = false,
    id,
    invalid = false,
    maxLength,
    onChange,
    placeholder,
    status,
    toolbar = "full",
    value,
}: RichTextEditorProps) {
    const extensions = useMemo(
        () => createRichTextExtensions({ placeholder, maxLength }),
        [maxLength, placeholder],
    );
    const onChangeRef = useRef(onChange);
    const lastEmittedHtmlRef = useRef(value || "");

    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    const editor = useEditor(
        {
            extensions,
            content: value || "",
            editable: !disabled,
            shouldRerenderOnTransaction: true,
            injectCSS: false,
            editorProps: {
                attributes: {
                    ...(id ? { id } : {}),
                    "aria-label": ariaLabel,
                    ...(ariaDescribedBy ? { "aria-describedby": ariaDescribedBy } : {}),
                    "aria-invalid": String(invalid),
                    class: cn(
                        richTextContentClassName,
                        contentClassName,
                        invalid && "outline-2 outline-error",
                    ),
                    spellcheck: "true",
                },
            },
            onUpdate: ({ editor: currentEditor }) => {
                const html = currentEditor.isEmpty ? "" : currentEditor.getHTML();
                if (html === lastEmittedHtmlRef.current) return;
                lastEmittedHtmlRef.current = html;
                onChangeRef.current(html);
            },
        },
        [extensions],
    );

    useEffect(() => {
        if (editor && editor.isEditable === disabled) {
            editor.setEditable(!disabled);
        }
    }, [disabled, editor]);

    useEffect(() => {
        if (!editor) return;
        editor.setOptions({
            editorProps: {
                attributes: {
                    ...(id ? { id } : {}),
                    "aria-label": ariaLabel,
                    ...(ariaDescribedBy ? { "aria-describedby": ariaDescribedBy } : {}),
                    "aria-invalid": String(invalid),
                    class: cn(
                        richTextContentClassName,
                        contentClassName,
                        invalid && "outline-2 outline-error",
                    ),
                    spellcheck: "true",
                },
            },
        });
    }, [ariaDescribedBy, ariaLabel, contentClassName, editor, id, invalid]);

    useEffect(() => {
        if (!editor) return;
        const currentHtml = editor.isEmpty ? "" : editor.getHTML();
        if (currentHtml !== value) {
            editor.commands.setContent(value || "", { emitUpdate: false });
        }
        lastEmittedHtmlRef.current = value || "";
    }, [editor, value]);

    if (!editor) {
        return (
            <div
                className={cn(
                    "min-h-48 rounded-default border border-outline-variant bg-surface-container-lowest",
                    contentClassName,
                    invalid && "border-error",
                    className,
                )}
                aria-label={ariaLabel}
                aria-busy="true"
            >
                <Skeleton
                    variant="rectangular"
                    className={cn("min-h-48", contentClassName)}
                />
            </div>
        );
    }

    const characterCount = editor.storage.characterCount.characters();

    return (
        <div
            className={cn(
                "overflow-hidden rounded-default border border-outline-variant bg-surface-container-lowest transition-colors duration-state-change ease-state-change focus-within:border-primary",
                invalid && "border-error focus-within:border-error",
                disabled && "opacity-70",
                className,
            )}
        >
            <Toolbar editor={editor} disabled={disabled} variant={toolbar} />
            <EditorContent editor={editor} />
            {status}
            {maxLength !== undefined && (
                <p
                    className="border-t border-outline-variant px-gutter-md py-gutter-xs text-right text-body-sm text-on-surface-variant"
                    aria-live="polite"
                >
                    {characterCount} / {maxLength} ký tự
                </p>
            )}
        </div>
    );
}
