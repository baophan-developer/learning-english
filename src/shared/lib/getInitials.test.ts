import { getInitials } from "./getInitials";

describe("getInitials", () => {
    it.each([
        ["Minh Thư", "MT"],
        ["Nguyễn Văn An", "NA"],
        ["đức", "Đ"],
        ["  Mai   ", "M"],
        ["", "?"],
        ["   ", "?"],
        ["😀 An", "😀A"],
    ])("lấy chữ viết tắt của %s", (name, expected) => {
        expect(getInitials(name)).toBe(expected);
    });
});
