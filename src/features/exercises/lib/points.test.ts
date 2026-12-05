import { formatPoints, formatPointsTenths, sumPoints, sumPointsTenths } from "./points";

describe("points", () => {
    it("cộng điểm theo đơn vị một phần mười, không tích lũy sai số", () => {
        const questions = [{ points: 0.1 }, { points: 0.2 }, { points: 0.3 }];
        expect(sumPointsTenths(questions)).toBe(6);
        expect(sumPoints(questions)).toBe(0.6);
        expect(formatPointsTenths(6)).toBe("0.6");
    });

    it("định dạng điểm với một chữ số thập phân", () => {
        expect(formatPoints(2)).toBe("2.0");
        expect(formatPoints(1.05)).toBe("1.1");
    });
});
