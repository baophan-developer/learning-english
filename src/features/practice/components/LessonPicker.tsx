import { Link } from "react-router-dom";
import { cn } from "../../../lib/cn";
import type { Lesson } from "../../lessons";

interface LessonPickerProps {
	lessons: Lesson[];
	selectedLessonId: string | null;
	shuffleOrder: boolean;
	onSelect: (lessonId: string) => void;
	onShuffleChange: (shuffle: boolean) => void;
	onStart: () => void;
}

/**
 * Cho phép chọn bài, bật xáo trộn câu và bắt đầu phiên kiểm tra.
 * Dùng tại PracticePage trước khi phiên luyện tập được khởi tạo.
 */
export function LessonPicker({
	lessons,
	selectedLessonId,
	shuffleOrder,
	onSelect,
	onShuffleChange,
	onStart,
}: LessonPickerProps) {
	if (lessons.length === 0) {
		return (
			<div className="rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
				<p className="text-slate-600 dark:text-slate-300">
					Bạn chưa có bài học nào để luyện tập.
				</p>
				<Link
					className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
					to="/create"
				>
					Tạo bài học
				</Link>
			</div>
		);
	}

	const canStart = Boolean(
		lessons.find(
			(lesson) =>
				lesson.id === selectedLessonId && lesson.pairs.length > 0,
		),
	);

	return (
		<section
			className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-6"
			aria-labelledby="practice-picker-title"
		>
			<div>
				<h2
					id="practice-picker-title"
					className="text-lg font-semibold text-slate-900 dark:text-white"
				>
					Chọn bài học
				</h2>
				<ul className="mt-3 grid gap-2">
					{lessons.map((lesson) => {
						const hasQuestions = lesson.pairs.length > 0;
						const selected = lesson.id === selectedLessonId;
						return (
							<li key={lesson.id}>
								<button
									type="button"
									disabled={!hasQuestions}
									aria-pressed={selected}
									onClick={() => onSelect(lesson.id)}
									className={cn(
										"flex min-h-12 w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition motion-reduce:transition-none",
										selected
											? "border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-400 dark:bg-blue-950 dark:text-blue-100"
											: "border-slate-200 text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800",
										!hasQuestions && "cursor-not-allowed opacity-60",
									)}
								>
									<span className="font-medium">{lesson.title}</span>
									<span className="shrink-0 text-sm text-slate-500 dark:text-slate-400">
										{hasQuestions
											? `${lesson.pairs.length} câu`
											: "Chưa có câu hỏi"}
									</span>
								</button>
							</li>
						);
					})}
				</ul>
			</div>

			<button
				type="button"
				role="checkbox"
				aria-checked={shuffleOrder}
				onClick={() => onShuffleChange(!shuffleOrder)}
				className="flex min-h-11 items-center gap-3 justify-self-start text-left text-sm text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-200"
			>
				<span
					aria-hidden="true"
					className={cn(
						"inline-flex size-5 items-center justify-center rounded border border-slate-400 text-xs font-bold text-white dark:border-slate-500",
						shuffleOrder && "border-blue-600 bg-blue-600 dark:border-blue-400 dark:bg-blue-500",
					)}
				>
					{shuffleOrder ? "✓" : null}
				</span>
				Xáo trộn thứ tự câu
			</button>

			<button
				type="button"
				disabled={!canStart}
				onClick={onStart}
				className="min-h-11 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none sm:w-auto sm:justify-self-start"
			>
				Bắt đầu kiểm tra
			</button>
		</section>
	);
}
