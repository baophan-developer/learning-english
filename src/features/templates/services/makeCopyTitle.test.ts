import { makeCopyTitle } from "./makeCopyTitle";

describe("makeCopyTitle", () => {
    it("tạo hậu tố bản sao duy nhất", () => {
        expect(makeCopyTitle("Bài học", ["Bài học", "Bài học (bản sao)"])).toBe(
            "Bài học (bản sao 2)",
        );
    });

    it("cắt tên gốc để tổng độ dài không vượt quá 120 ký tự", () => {
        expect(makeCopyTitle("a".repeat(120), [])).toHaveLength(120);
    });
});
