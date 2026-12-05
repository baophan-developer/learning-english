import { countWords } from "./countWords";

describe("countWords", () => {
    it("đếm các từ cách nhau bằng khoảng trắng, kể cả văn bản tiếng Việt", () => {
        expect(countWords("  Học   tiếng Việt\nmỗi ngày ")).toBe(5);
        expect(countWords("")).toBe(0);
        expect(countWords(" \n\t ")).toBe(0);
    });
});
