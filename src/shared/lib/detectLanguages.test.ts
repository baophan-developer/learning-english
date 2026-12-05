import { detectLanguages } from "./detectLanguages";

describe("detectLanguages", () => {
    it("nhận diện tiếng Việt, tiếng Anh và đoạn văn trộn", () => {
        expect(detectLanguages("Bài học hôm nay")).toBe("Tiếng Việt");
        expect(detectLanguages("Present perfect tense")).toBe("Tiếng Anh");
        expect(detectLanguages("Học Present Perfect hôm nay")).toBe(
            "Tiếng Việt & Tiếng Anh",
        );
    });

    it("trả rỗng khi chưa có chữ và nhận diện một số từ tiếng Việt không dấu", () => {
        expect(detectLanguages("123 ___")).toBe("");
        expect(detectLanguages("hoc bai")).toBe("Tiếng Việt");
        expect(detectLanguages("xin chao")).toBe("Tiếng Việt");
    });
});
