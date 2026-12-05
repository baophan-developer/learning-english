import { normalizeText } from "./normalizeText";

describe("normalizeText", () => {
    it("chuẩn hóa Unicode tổ hợp, khoảng trắng và chữ hoa thường", () => {
        expect(normalizeText("  CA\u0302U   trả lời  ")).toBe("câu trả lời");
    });

    it("giữ nguyên hoa thường khi được yêu cầu", () => {
        expect(normalizeText("  Hello   World ", true)).toBe("Hello World");
    });
});
