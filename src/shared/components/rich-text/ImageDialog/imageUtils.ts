export const MAX_IMAGE_SIZE_BYTES = 500 * 1024;

const allowedImageTypes = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

export function validateImageFile(file: File): string | undefined {
    if (!allowedImageTypes.has(file.type)) {
        return "Chỉ hỗ trợ ảnh PNG, JPEG, WebP hoặc GIF.";
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
        return "Ảnh vượt quá giới hạn 500 KB.";
    }
    return undefined;
}

export function readImageFileAsDataUrl(file: File): Promise<string> {
    const validationError = validateImageFile(file);
    if (validationError) return Promise.reject(new Error(validationError));

    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === "string") {
                resolve(reader.result);
            } else {
                reject(new Error("Không thể đọc nội dung ảnh."));
            }
        };
        reader.onerror = () => reject(new Error("Không thể đọc tệp ảnh đã chọn."));
        reader.readAsDataURL(file);
    });
}
