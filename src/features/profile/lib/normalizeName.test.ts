import { normalizeName } from "./normalizeName";

describe("normalizeName", () => {
    it("chuẩn hóa khoảng trắng và ký tự điều khiển", () => {
        expect(normalizeName("  Nguyễn\t Văn\nAn  ")).toBe("Nguyễn Văn An");
        expect(normalizeName("Minh\u0000Thư")).toBe("Minh Thư");
    });

    it("chuẩn hóa chuỗi phân rã Unicode về NFC", () => {
        expect(normalizeName("Thu\u031B")).toBe(normalizeName("Thư"));
    });

    it("trả chuỗi rỗng nếu chỉ có khoảng trắng", () => {
        expect(normalizeName(" \t\n ")).toBe("");
    });
});
