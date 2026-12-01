import type {CompareResult, WordResult} from "../types";

function normalizeWord(word: string) {
	return word
		.replace(/[’]/gu, "'")
		.replace(/[\p{P}\p{S}]/gu, (character) => (character === "'" ? character : ""))
		.toLowerCase();
}

/**
 * So sánh câu theo từ bằng LCS để các từ sau phần sai vẫn được ghép đúng.
 * Giữ nguyên token đầu vào trong kết quả; chuẩn hoá chỉ phục vụ so khớp.
 */
export function compareSentences(expected: string, actual: string): CompareResult {
	const expectedTokens = expected.trim().split(/\s+/u).filter(Boolean);
	const actualTokens = actual.trim().split(/\s+/u).filter(Boolean);
	const expectedWords = expectedTokens
		.map((text, index) => ({text, index, normalized: normalizeWord(text)}))
		.filter((word) => word.normalized.length > 0);
	const actualWords = actualTokens
		.map((text, index) => ({text, index, normalized: normalizeWord(text)}))
		.filter((word) => word.normalized.length > 0);

	const lcs = Array.from({length: expectedWords.length + 1}, () =>
		Array<number>(actualWords.length + 1).fill(0),
	);

	for (
		let expectedIndex = expectedWords.length - 1;
		expectedIndex >= 0;
		expectedIndex -= 1
	) {
		for (
			let actualIndex = actualWords.length - 1;
			actualIndex >= 0;
			actualIndex -= 1
		) {
			lcs[expectedIndex][actualIndex] =
				expectedWords[expectedIndex].normalized ===
				actualWords[actualIndex].normalized
					? 1 + lcs[expectedIndex + 1][actualIndex + 1]
					: Math.max(
							lcs[expectedIndex + 1][actualIndex],
							lcs[expectedIndex][actualIndex + 1],
						);
		}
	}

	const matchedExpectedIndexes = new Set<number>();
	const matchedActualIndexes = new Set<number>();
	let expectedIndex = 0;
	let actualIndex = 0;

	while (expectedIndex < expectedWords.length && actualIndex < actualWords.length) {
		if (
			expectedWords[expectedIndex].normalized ===
			actualWords[actualIndex].normalized
		) {
			matchedExpectedIndexes.add(expectedWords[expectedIndex].index);
			matchedActualIndexes.add(actualWords[actualIndex].index);
			expectedIndex += 1;
			actualIndex += 1;
		} else if (
			lcs[expectedIndex + 1][actualIndex] > lcs[expectedIndex][actualIndex + 1]
		) {
			expectedIndex += 1;
		} else {
			actualIndex += 1;
		}
	}

	const words: WordResult[] = actualTokens.map((text, index) => ({
		text,
		status:
			normalizeWord(text).length === 0 || matchedActualIndexes.has(index)
				? "correct"
				: "incorrect",
	}));
	const missingWords = expectedTokens.filter(
		(text, index) =>
			normalizeWord(text).length > 0 && !matchedExpectedIndexes.has(index),
	);

	return {
		isCorrect:
			missingWords.length === 0 && words.every((word) => word.status === "correct"),
		words,
		missingWords,
	};
}
