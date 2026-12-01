import type { SentencePair } from "../../lessons";

interface QuestionCardProps {
	pair: SentencePair;
	currentIndex: number;
	totalQuestions: number;
}

/**
 * Hiển thị tiến độ và câu tiếng Việt đang cần dịch.
 * Được render cho câu hiện tại trong một practice session.
 */
export function QuestionCard({
	pair,
	currentIndex,
	totalQuestions,
}: QuestionCardProps) {
	return (
		<section
			className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-6"
			aria-labelledby="practice-question-title"
		>
			<p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
				Câu {currentIndex + 1}/{totalQuestions}
			</p>
			<h2
				id="practice-question-title"
				className="text-xl font-semibold text-slate-900 dark:text-white sm:text-2xl"
			>
				{pair.vietnamese}
			</h2>
		</section>
	);
}
