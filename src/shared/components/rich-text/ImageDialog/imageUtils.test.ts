import {
    MAX_IMAGE_SIZE_BYTES,
    readImageFileAsDataUrl,
    validateImageFile,
} from "./imageUtils";

describe("imageUtils", () => {
    it("chấp nhận định dạng ảnh hỗ trợ có kích thước đúng giới hạn", () => {
        const file = new File([new Uint8Array(MAX_IMAGE_SIZE_BYTES)], "anh.png", {
            type: "image/png",
        });

        expect(validateImageFile(file)).toBeUndefined();
    });

    it("từ chối định dạng không hỗ trợ và tệp lớn hơn 500 KB", () => {
        const unsupported = new File(["text"], "anh.svg", { type: "image/svg+xml" });
        const tooLarge = new File([new Uint8Array(MAX_IMAGE_SIZE_BYTES + 1)], "anh.png", {
            type: "image/png",
        });

        expect(validateImageFile(unsupported)).toContain("PNG, JPEG, WebP hoặc GIF");
        expect(validateImageFile(tooLarge)).toContain("500 KB");
    });

    it("đọc ảnh hợp lệ thành data URL", async () => {
        const file = new File(["image"], "anh.webp", { type: "image/webp" });

        await expect(readImageFileAsDataUrl(file)).resolves.toMatch(
            /^data:image\/webp;base64,/,
        );
    });

    it("từ chối tệp không hợp lệ trước khi đọc", async () => {
        const file = new File(["text"], "anh.svg", { type: "image/svg+xml" });

        await expect(readImageFileAsDataUrl(file)).rejects.toThrow("Chỉ hỗ trợ ảnh");
    });
});
