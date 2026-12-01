import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { Modal } from "../../../components/ui/modal";
import { useLessonStore } from "../../lessons";
import { AnswerForm } from "../components/AnswerForm";
import { LessonPicker } from "../components/LessonPicker";
import { QuestionCard } from "../components/QuestionCard";
import { SummaryView } from "../components/SummaryView";
import { WordResultView } from "../components/WordResultView";
import { usePracticeSession } from "../hooks/usePracticeSession";
import { compareSentences } from "../utils/compareSentences";
import type { PracticeQuestionResult } from "../types";

/**
 * Trang chọn bài, luyện dịch từng câu và xem kết quả cuối phiên.
 * Dữ liệu phiên được giữ cục bộ; danh sách lesson chỉ được đọc từ store.
 */
export function PracticePage() {
	const lessons = useLessonStore((state) => state.lessons);
	const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
	const [shuffleOrder, setShuffleOrder] = useState(false);
	const [confirmEarlyFinish, setConfirmEarlyFinish] = useState(false);
	const selectedLesson =
		lessons.find((lesson) => lesson.id === selectedLessonId) ?? null;
	const {
		session,
		startSession,
		submitAnswer,
		nextQuestion,
		finishEarly,
		resetSession,
	} = usePracticeSession(selectedLesson, shuffleOrder);

	function handleSubmitAnswer(answer: string) {
		const pair = session?.questions[session.currentIndex];
		if (!pair) {
			return;
		}

		submitAnswer(answer, compareSentences(pair.english, answer));
	}

	function handleEarlyFinish() {
		finishEarly();
		setConfirmEarlyFinish(false);
	}

	function handleChooseAnother() {
		resetSession();
		setSelectedLessonId(null);
	}

	if (!session) {
		return (
			<section className="mx-auto grid w-full max-w-3xl gap-5">
				<header>
					<h1 className="text-2xl font-bold text-slate-900 dark:text-white">
						Kiểm tra
					</h1>
					<p className="mt-2 text-slate-600 dark:text-slate-300">
						Nhập bản dịch tiếng Anh cho từng câu.
					</p>
				</header>
				<LessonPicker
					lessons={lessons}
					selectedLessonId={selectedLessonId}
					shuffleOrder={shuffleOrder}
					onSelect={setSelectedLessonId}
					onShuffleChange={setShuffleOrder}
					onStart={startSession}
				/>
			</section>
		);
	}

	if (session.phase === "finished") {
		const results = session.results.filter(
			(result): result is PracticeQuestionResult => result !== undefined,
		);

		return (
			<section className="mx-auto w-full max-w-3xl">
				<SummaryView
					results={results}
					totalQuestions={session.questions.length}
					onRetry={startSession}
					onChooseAnother={handleChooseAnother}
				/>
			</section>
		);
	}

	const currentPair = session.questions[session.currentIndex];
	const currentResult = session.results[session.currentIndex];

	return (
		<section className="mx-auto grid w-full max-w-3xl gap-5">
			<header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
				<h1 className="text-2xl font-bold text-slate-900 dark:text-white">
					Kiểm tra
				</h1>
				<Button
					type="button"
					variant="secondary"
					onClick={() => setConfirmEarlyFinish(true)}
				>
					Kết thúc sớm
				</Button>
			</header>

			<QuestionCard
				pair={currentPair}
				currentIndex={session.currentIndex}
				totalQuestions={session.questions.length}
			/>

			{session.phase === "answering" ? (
				<AnswerForm
					key={`${currentPair.id}-${session.currentIndex}`}
					onSubmit={handleSubmitAnswer}
				/>
			) : currentResult ? (
				<>
					<WordResultView
						answer={currentResult.answer}
						expectedAnswer={currentPair.english}
						words={currentResult.comparison.words}
						missingWords={currentResult.comparison.missingWords}
						isCorrect={currentResult.comparison.isCorrect}
					/>
					<button
						type="button"
						onClick={nextQuestion}
						className="min-h-11 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none sm:w-auto sm:justify-self-start"
					>
						{session.currentIndex === session.questions.length - 1
							? "Xem kết quả"
							: "Câu tiếp theo"}
					</button>
				</>
			) : null}

			<Modal
				open={confirmEarlyFinish}
				onClose={() => setConfirmEarlyFinish(false)}
				size="sm"
			>
				<Modal.Header>Kết thúc bài kiểm tra?</Modal.Header>
				<Modal.Body>
					Bạn có chắc muốn kết thúc? Các câu chưa làm sẽ không được tính.
				</Modal.Body>
				<Modal.Footer>
					<Button
						type="button"
						variant="secondary"
						onClick={() => setConfirmEarlyFinish(false)}
					>
						Tiếp tục làm bài
					</Button>
					<Button type="button" variant="error" onClick={handleEarlyFinish}>
						Kết thúc
					</Button>
				</Modal.Footer>
			</Modal>
		</section>
	);
}