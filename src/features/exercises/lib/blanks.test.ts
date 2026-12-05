import { countBlanks, previewBlanks, synchronizeBlankAnswers } from "./blanks";

describe("blanks", () => {
    it("đếm các vị trí điền và hiển thị dấu ngoặc trong bản xem trước", () => {
        expect(countBlanks("___ + ___ = ___")).toBe(3);
        expect(previewBlanks("___ + ___")).toBe("[___] + [___]");
    });

    it("giữ câu trả lời hiện có và tạo/xóa dòng theo số chỗ trống", () => {
        const existing = [{ id: "blank-1", answers: ["câu trả lời"] }];
        const synchronized = synchronizeBlankAnswers("___ ___", existing, (index) => ({
            id: `blank-${index + 1}`,
            answers: [""],
        }));

        expect(synchronized).toEqual([existing[0], { id: "blank-2", answers: [""] }]);
        expect(
            synchronizeBlankAnswers("", synchronized, () => {
                throw new Error("Không cần tạo thêm chỗ trống.");
            }),
        ).toEqual([]);
    });
});
