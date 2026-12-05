import { slugify } from "./slugify";

describe("slugify", () => {
    it("chuyển tiếng Việt và ký tự đặc biệt thành slug", () => {
        expect(slugify("  Đề ôn tập: Tiếng Việt! ")).toBe("de-on-tap-tieng-viet");
    });

    it("giới hạn độ dài và dùng tên mặc định khi kết quả rỗng", () => {
        expect(slugify("a".repeat(75))).toHaveLength(60);
        expect(slugify(" !!! ")).toBe("template");
    });
});
