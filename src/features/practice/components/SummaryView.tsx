import { Link } from "react-router-dom";
import type { PracticeQuestionResult } from "../types";
import { WordResultView } from "./WordResultView";

interface SummaryViewProps {
	results: PracticeQuestionResult[];
	totalQuestions: number;
	onRetry: () => void;
	onChooseAnother: () => void;
}

/**
 * Tổng kết các câu đã làm, điểm số và kết quả từng câu.
 * Hỗ trợ làm lại snapshot hiện tại hoặc quay về chọn bài khác.
 */
export function SummaryView({
	results,
	totalQuestions,
	onRetry,
	onChooseAnother,
}: SummaryViewProps) {
	const correctCount = results.filter(
		(result) => result.comparison.isCorrect,
	).length;

	return (
		<section
			className="grid gap-6"
			aria-labelledby="practice-summary-title"
		>
			<div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-6">
				<h2
					id="practice-summary-title"
					className="text-xl font-semibold text-slate-900 dark:text-white"
				>
					Kết quả luyện tập
				</h2>
				<p className="mt-2 text-slate-700 dark:text-slate-200">
					<strong>
						{correctCount}/{results.length}
					</strong>{" "}
					câu đúng hoàn toàn
				</p>
				{results.length < totalQuestions ? (
					<p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
						Đã làm {results.length}/{totalQuestions} câu.
					</p>
				) : null}
				<div className="mt-5 flex flex-col gap-3 sm:flex-row">
					<button
						type="button"
						onClick={onRetry}
						className="min-h-11 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
					>
						Làm lại bài này
					</button>
					<button
						type="button"
						onClick={onChooseAnother}
						className="min-h-11 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800"
					>
						Chọn bài khác
					</button>
					<Link
						to="/create"
						className="inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-blue-300 dark:hover:bg-blue-950"
					>
						Quản lý bài học
					</Link>
				</div>
			</div>

			{results.length > 0 ? (
				<ol className="grid gap-4">
					{results.map((result, index) => (
						<li
							key={result.pair.id}
							className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 sm:p-5"
						>
							<h3 className="font-semibold text-slate-900 dark:text-white">
								Câu {index + 1}: {result.pair.vietnamese}
							</h3>
							<WordResultView
								answer={result.answer}
								expectedAnswer={result.pair.english}
								words={result.comparison.words}
								missingWords={result.comparison.missingWords}
								isCorrect={result.comparison.isCorrect}
							/>
						</li>
					))}
				</ol>
			) : (
				<p className="rounded-xl border border-slate-200 bg-white p-5 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
					Chưa có câu trả lời nào được ghi nhận.
				</p>
			)}
		</section>
	);
}
