import type { SentencePair } from "../lessons";

export type WordStatus = "correct" | "incorrect";

export interface WordResult {
	text: string;
	status: WordStatus;
}

export interface CompareResult {
	isCorrect: boolean;
	words: WordResult[];
	missingWords: string[];
}

export interface PracticeQuestionResult {
	pair: SentencePair;
	answer: string;
	comparison: CompareResult;
}

export type PracticePhase = "answering" | "reviewing" | "finished";

export interface PracticeSession {
	questions: SentencePair[];
	currentIndex: number;
	results: Array<PracticeQuestionResult | undefined>;
	phase: PracticePhase;
}
