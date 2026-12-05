import { FiArrowDown, FiArrowUp, FiTrash2 } from "react-icons/fi";
import { Button, Card, EmptyState, Badge } from "@/shared/components/ui";
import {
    formatPointsTenths,
    formatPoints,
    getDefinition,
    getQuestionTypeLabel,
    isActiveQuestionType,
    sumPointsTenths,
    summarizeQuestion,
} from "@/features/exercises";
import type { Question } from "@/features/exercises";

interface QuestionListProps {
    questions: Question[];
    selectedIndex: number | null;
    onEdit: (index: number) => void;
    onDelete: (index: number) => void;
    onMove: (index: number, direction: -1 | 1) => void;
}

export function QuestionList({
    onDelete,
    onEdit,
    onMove,
    questions,
    selectedIndex,
}: QuestionListProps) {
    const totalPoints = formatPointsTenths(sumPointsTenths(questions));

    return (
        <section className="grid gap-gutter-md">
            <div className="flex flex-wrap items-end justify-between gap-gutter-sm">
                <h2
                    id="question-list-heading"
                    tabIndex={-1}
                    className="text-title-lg text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                >
                    Danh sách câu hỏi trong template
                </h2>
                <p className="text-body-sm text-on-surface-variant">
                    {questions.length} câu hỏi · Tổng {totalPoints} điểm
                </p>
            </div>
            {questions.length === 0 ? (
                <EmptyState
                    title="Chưa có câu hỏi nào"
                    description="Chọn một dạng bài tập và soạn câu hỏi đầu tiên."
                />
            ) : (
                <ol className="grid gap-gutter-sm">
                    {questions.map((question, index) => {
                        if (!isActiveQuestionType(question.type)) return null;
                        const definition = getDefinition(question.type);
                        return (
                            <li key={question.id}>
                                <Card
                                    variant="interactive"
                                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-gutter-sm p-gutter-md"
                                >
                                    <button
                                        id={`question-list-edit-${question.id}`}
                                        type="button"
                                        onClick={() => onEdit(index)}
                                        aria-label={`Sửa câu hỏi ${index + 1}: ${summarizeQuestion(question)}`}
                                        className="grid min-w-0 justify-items-start gap-gutter-xs rounded-default text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                    >
                                        <span className="flex flex-wrap items-center gap-gutter-xs">
                                            <Badge
                                                variant={
                                                    selectedIndex === index
                                                        ? "primary"
                                                        : "neutral"
                                                }
                                                icon={definition.icon}
                                            >
                                                {getQuestionTypeLabel(question)}
                                            </Badge>
                                            <span className="text-body-sm text-on-surface-variant">
                                                {formatPoints(question.points)} điểm
                                            </span>
                                        </span>
                                        <span className="line-clamp-2 text-body-md text-on-surface">
                                            {summarizeQuestion(question)}
                                        </span>
                                    </button>
                                    <div className="flex items-center gap-gutter-xs opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                                        <Button
                                            type="button"
                                            variant="transparent"
                                            aria-label={`Chuyển câu ${index + 1} lên`}
                                            disabled={index === 0}
                                            onClick={() => onMove(index, -1)}
                                        >
                                            <FiArrowUp aria-hidden="true" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="transparent"
                                            aria-label={`Chuyển câu ${index + 1} xuống`}
                                            disabled={index === questions.length - 1}
                                            onClick={() => onMove(index, 1)}
                                        >
                                            <FiArrowDown aria-hidden="true" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="transparent"
                                            aria-label={`Xóa câu hỏi ${index + 1}`}
                                            onClick={() => onDelete(index)}
                                        >
                                            <FiTrash2
                                                aria-hidden="true"
                                                className="text-error"
                                            />
                                        </Button>
                                    </div>
                                </Card>
                            </li>
                        );
                    })}
                </ol>
            )}
        </section>
    );
}
