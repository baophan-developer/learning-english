import { compareSentences } from "./compareSentences";

describe("compareSentences", () => {
	it("nhận diện câu khớp hoàn toàn", () => {
		expect(compareSentences("hello world", "hello world").isCorrect).toBe(true);
	});

	it("không phân biệt hoa thường, dấu câu và khoảng trắng", () => {
		expect(
			compareSentences("Hello,   world!", "  hello world  ").isCorrect,
		).toBe(true);
	});

	it("giữ dấu nháy đơn và chuẩn hóa nháy cong", () => {
		expect(compareSentences("don't", "don't").isCorrect).toBe(true);
		expect(compareSentences("don't", "dont").isCorrect).toBe(false);
		expect(compareSentences("it’s fine", "it's fine").isCorrect).toBe(true);
	});

	it("chỉ đánh dấu sai từ không khớp ở giữa câu", () => {
		const result = compareSentences(
			"I like fresh apples",
			"I like rotten apples",
		);

		expect(result.words.map((word) => word.status)).toEqual([
			"correct",
			"correct",
			"incorrect",
			"correct",
		]);
	});

	it("dùng LCS để giữ đúng các từ sau từ thừa", () => {
		const result = compareSentences(
			"I like fresh apples",
			"I like very fresh apples",
		);

		expect(result.words.map((word) => word.status)).toEqual([
			"correct",
			"correct",
			"incorrect",
			"correct",
			"correct",
		]);
		expect(result.isCorrect).toBe(false);
	});

	it("liệt kê từ đáp án bị thiếu", () => {
		const result = compareSentences("I really like apples", "I like apples");

		expect(result.missingWords).toEqual(["really"]);
		expect(result.isCorrect).toBe(false);
	});

	it("xử lý câu hoàn toàn khác nhau và chuỗi rỗng", () => {
		const different = compareSentences("hello world", "goodbye");
		expect(different.words[0].status).toBe("incorrect");
		expect(different.missingWords).toEqual(["hello", "world"]);
		expect(compareSentences("", "").isCorrect).toBe(true);
		expect(compareSentences("hello", "").missingWords).toEqual(["hello"]);
		expect(compareSentences("", "hello").words[0].status).toBe("incorrect");
	});
});
