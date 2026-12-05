import { normalizeText } from "../../lib/normalizeText";
import type { QuestionAnswer, QuestionGrade, WordOrderQuestion } from "../../types";

export function gradeWordOrder(
    question: WordOrderQuestion,
    answer: QuestionAnswer,
): QuestionGrade {
    const sentenceWords = question.sentence
        .normalize("NFC")
        .trim()
        .split(/\s+/u)
        .filter(Boolean);
    const submitted = Array.isArray(answer)
        ? answer
              .map((tokenId) => {
                  if (tokenId.startsWith("w")) {
                      const index = Number(tokenId.slice(1));
                      return Number.isInteger(index) ? (sentenceWords[index] ?? "") : "";
                  }
                  if (tokenId.startsWith("d")) {
                      const index = Number(tokenId.slice(1));
                      return Number.isInteger(index)
                          ? (question.distractors[index] ?? "")
                          : "";
                  }
                  return tokenId;
              })
              .join(" ")
        : typeof answer === "string"
          ? answer
          : "";
    const correct = normalizeText(submitted) === normalizeText(question.sentence);

    return {
        status: correct ? "correct" : "incorrect",
        score: correct ? question.points : 0,
        maxScore: question.points,
        correctAnswer: question.sentence,
    };
}
