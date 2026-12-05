import { htmlToPlainText } from "./htmlToPlainText";

describe("htmlToPlainText", () => {
    it("lấy văn bản từ thẻ lồng nhau và giữ ngắt đoạn", () => {
        expect(
            htmlToPlainText(
                "<p>Chào <strong>mọi người</strong></p><ul><li>Bài học</li><li>Mới</li></ul>",
            ),
        ).toBe("Chào mọi người\n\nBài học\n\nMới");
    });

    it("bỏ nội dung script mà không thực thi mã", () => {
        expect(
            htmlToPlainText("<p>Nội dung</p><script>window.injected = true</script>"),
        ).toBe("Nội dung");
        expect(window).not.toHaveProperty("injected");
    });
});
