import { formatFileSize } from "./formatFileSize";

describe("formatFileSize", () => {
    it("định dạng byte, kilobyte và megabyte theo cơ số 1024", () => {
        expect(formatFileSize(0)).toBe("0 B");
        expect(formatFileSize(1023)).toBe("1023 B");
        expect(formatFileSize(1024)).toBe("1 KB");
        expect(formatFileSize(42 * 1024)).toBe("42 KB");
        expect(formatFileSize(1.5 * 1024 * 1024)).toBe("1.5 MB");
    });
});
