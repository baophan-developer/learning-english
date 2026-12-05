import { useId, useState, type FormEvent } from "react";
import type { Editor } from "@tiptap/core";
import { Button, InputField, Modal } from "@/shared/components/ui";
import { normalizeAllowedLink } from "./linkUtils";

export interface LinkDialogProps {
    editor: Editor;
    open: boolean;
    onClose: () => void;
}

export function LinkDialog({ editor, onClose, open }: LinkDialogProps) {
    const generatedId = useId();
    const inputId = `${generatedId}-url`;
    const [href, setHref] = useState(() => editor.getAttributes("link").href ?? "");
    const [error, setError] = useState("");

    if (!open) return null;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const normalizedLink = normalizeAllowedLink(href);
        if (!normalizedLink) {
            setError("Nhập liên kết bắt đầu bằng http, https hoặc mailto.");
            return;
        }

        editor.chain().focus().setLink({ href: normalizedLink }).run();
        onClose();
    };

    return (
        <Modal open={open} onClose={onClose} title="Chèn liên kết">
            <form onSubmit={handleSubmit} className="grid gap-gutter-md">
                <InputField
                    id={inputId}
                    label="Địa chỉ liên kết"
                    type="text"
                    value={href}
                    onChange={(event) => {
                        setHref(event.currentTarget.value);
                        setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    placeholder="https://example.com"
                    className={
                        error ? "border-error focus-visible:outline-error" : undefined
                    }
                />
                {error && (
                    <p
                        id={`${inputId}-error`}
                        role="alert"
                        className="text-body-sm text-error"
                    >
                        {error}
                    </p>
                )}
                <div className="flex flex-wrap justify-end gap-gutter-sm">
                    {editor.isActive("link") && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => {
                                editor.chain().focus().unsetLink().run();
                                onClose();
                            }}
                            className="border-error text-error hover:bg-error-container"
                        >
                            Gỡ liên kết
                        </Button>
                    )}
                    <Button type="button" variant="outline" onClick={onClose}>
                        Hủy
                    </Button>
                    <Button type="submit">Lưu liên kết</Button>
                </div>
            </form>
        </Modal>
    );
}
