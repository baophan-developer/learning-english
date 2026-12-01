export interface SentencePair {
	id: string;
	vietnamese: string;
	english: string;
}

export interface Lesson {
	id: string;
	title: string;
	createdAt: number;
	pairs: SentencePair[];
}
