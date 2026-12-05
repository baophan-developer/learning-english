import { useId, useState, type ChangeEvent, type FormEvent } from "react";
import type { Editor } from "@tiptap/core";
import { Button, InputField, Modal } from "@/shared/components/ui";
import { readImageFileAsDataUrl } from "./imageUtils";

export interface ImageDialogProps {
    editor: Editor;
    open: boolean;
    onClose: () => void;
}

function normalizeImageUrl(value: string): string | undefined {
    try {
        const parsedUrl = new URL(value.trim());
        return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
            ? parsedUrl.toString()
            : undefined;
    } catch {
        return undefined;
    }
}

export function ImageDialog({ editor, onClose, open }: ImageDialogProps) {
    const generatedId = useId();
    const urlId = `${generatedId}-url`;
    const fileId = `${generatedId}-file`;
    const altId = `${generatedId}-alt`;
    const [sourceType, setSourceType] = useState<"url" | "file">("url");
    const [url, setUrl] = useState("");
    const [alt, setAlt] = useState("");
    const [file, setFile] = useState<File>();
    const [error, setError] = useState("");
    const [isReading, setIsReading] = useState(false);

    if (!open) return null;

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.currentTarget.files?.[0];
        setFile(selectedFile);
        setError("");
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        let src: string | undefined;

        if (sourceType === "url") {
            src = normalizeImageUrl(url);
            if (!src) {
                setError("Nhập địa chỉ ảnh hợp lệ bắt đầu bằng http hoặc https.");
                return;
            }
        } else {
            if (!file) {
                setError("Chọn một tệp ảnh trước khi tiếp tục.");
                return;
            }

            setIsReading(true);
            try {
                src = await readImageFileAsDataUrl(file);
            } catch (readError) {
                setError(
                    readError instanceof Error
                        ? readError.message
                        : "Không thể đọc tệp ảnh.",
                );
                setIsReading(false);
                return;
            }
            setIsReading(false);
        }

        editor.chain().focus().setImage({ src, alt: alt.trim() }).run();
        onClose();
    };

    return (
        <Modal open={open} onClose={onClose} title="Chèn ảnh">
            <div className="grid gap-gutter-md">
                <div
                    role="group"
                    aria-label="Nguồn ảnh"
                    className="flex flex-wrap gap-gutter-sm"
                >
                    <Button
                        type="button"
                        variant={sourceType === "url" ? "secondary" : "outline"}
                        aria-pressed={sourceType === "url"}
                        onClick={() => {
                            setSourceType("url");
                            setError("");
                        }}
                    >
                        Từ đường dẫn
                    </Button>
                    <Button
                        type="button"
                        variant={sourceType === "file" ? "secondary" : "outline"}
                        aria-pressed={sourceType === "file"}
                        onClick={() => {
                            setSourceType("file");
                            setError("");
                        }}
                    >
                        Từ tệp ảnh
                    </Button>
                </div>
                <form onSubmit={handleSubmit} className="grid gap-gutter-md">
                    {sourceType === "url" ? (
                        <InputField
                            id={urlId}
                            label="Địa chỉ ảnh"
                            type="text"
                            value={url}
                            onChange={(event) => {
                                setUrl(event.currentTarget.value);
                                setError("");
                            }}
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? `${generatedId}-error` : undefined}
                            placeholder="https://example.com/anh.webp"
                            className={
                                error
                                    ? "border-error focus-visible:outline-error"
                                    : undefined
                            }
                        />
                    ) : (
                        <InputField
                            id={fileId}
                            label="Tệp ảnh (tối đa 500 KB)"
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/gif"
                            onChange={handleFileChange}
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? `${generatedId}-error` : undefined}
                            className="py-gutter-sm text-body-sm file:mr-gutter-sm file:rounded-sm file:border-0 file:bg-surface-container-low file:px-gutter-sm file:py-gutter-xs file:text-label-md file:text-on-surface"
                        />
                    )}
                    {file && sourceType === "file" && (
                        <p className="text-body-sm text-on-surface-variant">
                            {file.name}
                        </p>
                    )}
                    <InputField
                        id={altId}
                        label="Mô tả ảnh"
                        type="text"
                        value={alt}
                        onChange={(event) => setAlt(event.currentTarget.value)}
                    />
                    <p className="text-body-sm text-on-surface-variant">
                        Ảnh tải lên được lưu dạng base64, có thể làm tăng dung lượng dữ
                        liệu bài học.
                    </p>
                    {error && (
                        <p
                            id={`${generatedId}-error`}
                            role="alert"
                            className="text-body-sm text-error"
                        >
                            {error}
                        </p>
                    )}
                    <div className="flex flex-wrap justify-end gap-gutter-sm">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isReading}
                        >
                            Hủy
                        </Button>
                        <Button type="submit" disabled={isReading} loading={isReading}>
                            {isReading ? "Đang đọc ảnh…" : "Chèn ảnh"}
                        </Button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}
