import { normalizeAllowedLink } from "./linkUtils";

describe("normalizeAllowedLink", () => {
    it("chấp nhận liên kết web, mail và tự thêm https cho tên miền", () => {
        expect(normalizeAllowedLink("https://example.com")).toBe("https://example.com");
        expect(normalizeAllowedLink("example.com/lesson")).toBe(
            "https://example.com/lesson",
        );
        expect(normalizeAllowedLink("mailto:teacher@example.com")).toBe(
            "mailto:teacher@example.com",
        );
    });

    it("từ chối scheme không an toàn hoặc sai định dạng", () => {
        expect(normalizeAllowedLink("javascript:alert(1)")).toBeUndefined();
        expect(normalizeAllowedLink("data:text/html,hi")).toBeUndefined();
        expect(normalizeAllowedLink("")).toBeUndefined();
    });
});
