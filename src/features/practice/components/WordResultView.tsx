import type { WordResult } from "../types";

interface WordResultViewProps {
	answer: string;
	expectedAnswer: string;
	words: WordResult[];
	missingWords: string[];
	isCorrect: boolean;
}

/**
 * Hiển thị nguyên văn câu trả lời và trạng thái từng từ bằng màu/nhãn đọc.
 * Các từ sai có gạch chân sóng; từ còn thiếu được liệt kê riêng.
 */
export function WordResultView({
	answer,
	expectedAnswer,
	words,
	missingWords,
	isCorrect,
}: WordResultViewProps) {
	const segments = answer.split(/(\s+)/u);

	return (
		<div
			className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-6"
			aria-live="polite"
		>
			<h3 className="font-semibold text-slate-900 dark:text-white">
				{isCorrect ? "Chính xác!" : "Kết quả câu trả lời"}
			</h3>
			<p className="break-words text-lg leading-relaxed text-slate-800 dark:text-slate-100">
				{segments.map((segment, segmentIndex) => {
					if (segment.length === 0) {
						return null;
					}
					if (/^\s+$/u.test(segment)) {
						return segment;
					}

					const wordIndex = segments
						.slice(0, segmentIndex)
						.filter(
							(previousSegment) =>
								previousSegment.length > 0 &&
								!/^\s+$/u.test(previousSegment),
						)
						.length;
					const word = words[wordIndex];
					if (!word) {
						return segment;
					}

					const correct = word.status === "correct";
					return (
						<span
							key={`answer-word-${segmentIndex}`}
							className={
								correct
									? "text-green-600 dark:text-green-400"
									: "text-red-600 underline decoration-wavy dark:text-red-400"
							}
						>
							{segment}
							<span className="sr-only">{correct ? " đúng" : " sai"}</span>
						</span>
					);
				})}
			</p>

			{!isCorrect ? (
				<div className="grid gap-3 rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
					<p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
					Đáp án đúng:{" "}
					<span className="font-normal">{expectedAnswer}</span>
					</p>
					{missingWords.length > 0 ? (
						<p className="text-sm text-slate-700 dark:text-slate-200">
							<span className="font-semibold">Từ còn thiếu:</span>{" "}
							{missingWords.join(", ")}
						</p>
					) : null}
				</div>
			) : null}
		</div>
	);
}
