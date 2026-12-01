import { useReducer } from "react";
import type { Lesson, SentencePair } from "../../lessons";
import type {
	CompareResult,
	PracticeQuestionResult,
	PracticeSession,
} from "../types";

type SessionAction =
	| { type: "start"; questions: SentencePair[] }
	| { type: "submit"; answer: string; comparison: CompareResult }
	| { type: "next" }
	| { type: "finish" }
	| { type: "reset" };

function sessionReducer(
	state: PracticeSession | null,
	action: SessionAction,
): PracticeSession | null {
	if (action.type === "reset") {
		return null;
	}

	if (action.type === "start") {
		return {
			questions: action.questions,
			currentIndex: 0,
			results: Array<PracticeQuestionResult | undefined>(
				action.questions.length,
			).fill(undefined),
			phase: "answering",
		};
	}

	if (!state) {
		return state;
	}

	if (action.type === "submit" && state.phase === "answering") {
		const pair = state.questions[state.currentIndex];
		if (!pair) {
			return state;
		}

		const results = [...state.results];
		results[state.currentIndex] = {
			pair,
			answer: action.answer,
			comparison: action.comparison,
		};

		return { ...state, results, phase: "reviewing" };
	}

	if (action.type === "next" && state.phase === "reviewing") {
		if (state.currentIndex === state.questions.length - 1) {
			return { ...state, phase: "finished" };
		}

		return {
			...state,
			currentIndex: state.currentIndex + 1,
			phase: "answering",
		};
	}

	if (action.type === "finish") {
		return { ...state, phase: "finished" };
	}

	return state;
}

function shuffleQuestions(questions: SentencePair[]) {
	const shuffled = [...questions];
	for (let index = shuffled.length - 1; index > 0; index -= 1) {
		const randomIndex = Math.floor(Math.random() * (index + 1));
		[shuffled[index], shuffled[randomIndex]] = [
			shuffled[randomIndex],
			shuffled[index],
		];
	}
	return shuffled;
}

/**
 * Quản lý phiên luyện tập cục bộ bằng useReducer, không persist.
 * startSession chụp snapshot cặp câu và có thể xáo trộn thứ tự.
 */
export function usePracticeSession(
	lesson: Lesson | null,
	shuffleOrder: boolean,
) {
	const [session, dispatch] = useReducer(sessionReducer, null);

	function startSession() {
		if (!lesson || lesson.pairs.length === 0) {
			return;
		}

		const questions = lesson.pairs.map((pair) => ({ ...pair }));
		dispatch({
			type: "start",
			questions: shuffleOrder ? shuffleQuestions(questions) : questions,
		});
	}

	function submitAnswer(answer: string, comparison: CompareResult) {
		dispatch({ type: "submit", answer, comparison });
	}

	function nextQuestion() {
		dispatch({ type: "next" });
	}

	function finishEarly() {
		dispatch({ type: "finish" });
	}

	function resetSession() {
		dispatch({ type: "reset" });
	}

	return {
		session,
		startSession,
		submitAnswer,
		nextQuestion,
		finishEarly,
		resetSession,
	};
}
