import { FiBookOpen, FiEdit2, FiFileText, FiPlay } from "react-icons/fi";
import { ROUTES } from "@/app/router/routes";
import type { TemplateLevel } from "@/features/templates";
import { Badge, ButtonLink } from "@/shared/components/ui";
import { formatPointsTenths } from "@/features/exercises";
import { TEMPLATE_LEVEL_LABELS } from "@/features/templates";
import { formatUpdatedAt } from "../lib/formatUpdatedAt";
import type { LessonSummary } from "../types";

interface LessonCardProps {
    lesson: LessonSummary;
}

function levelLabel(level: TemplateLevel | undefined): string | undefined {
    return level ? TEMPLATE_LEVEL_LABELS[level] : undefined;
}

export function LessonCard({ lesson }: LessonCardProps) {
    const isPublished = lesson.status === "published";
    const actionLabel = isPublished ? "Chỉnh sửa" : "Tiếp tục soạn";
    const metadata = [
        levelLabel(lesson.level),
        `${lesson.questionCount} câu hỏi (${formatPointsTenths(lesson.totalPoints)} điểm)`,
        `Cập nhật ${formatUpdatedAt(lesson.updatedAt, new Date())}`,
    ].filter((value): value is string => Boolean(value));

    return (
        <li className="group flex min-w-0 flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg transition-colors duration-state-change ease-state-change hover:border-primary focus-within:border-primary sm:flex-row sm:items-start">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-default bg-surface-container text-on-surface-variant transition-colors group-hover:bg-secondary-container group-hover:text-on-secondary-container">
                {isPublished ? (
                    <FiBookOpen aria-hidden="true" className="size-5" />
                ) : (
                    <span className="relative inline-flex">
                        <FiFileText aria-hidden="true" className="size-5" />
                        <FiEdit2
                            aria-hidden="true"
                            className="absolute -bottom-1 -right-1 size-3 bg-surface-container-lowest"
                        />
                    </span>
                )}
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start gap-gutter-sm">
                    <h2 className="line-clamp-2 min-w-0 flex-1 text-title-lg text-on-surface">
                        {lesson.title}
                    </h2>
                    <Badge variant={isPublished ? "success" : "neutral"}>
                        {isPublished ? "Đã xuất bản" : "Bản nháp"}
                    </Badge>
                </div>
                {lesson.description && (
                    <p className="mt-gutter-xs line-clamp-2 text-body-md text-on-surface-variant">
                        {lesson.description}
                    </p>
                )}
                <p className="mt-gutter-sm flex flex-wrap items-center gap-x-gutter-sm gap-y-gutter-xs text-body-sm text-on-surface-variant">
                    {metadata.map((item, index) => (
                        <span
                            key={item}
                            className="inline-flex items-center gap-gutter-sm"
                        >
                            {index > 0 && <span aria-hidden="true">·</span>}
                            {item}
                        </span>
                    ))}
                </p>
            </div>
            <div className="flex shrink-0 flex-col gap-gutter-sm sm:flex-row">
                <ButtonLink
                    to={ROUTES.templateEdit(lesson.id)}
                    variant="outline"
                    aria-label={`${actionLabel} ${lesson.title}`}
                    className="w-full sm:w-auto"
                >
                    <FiEdit2 aria-hidden="true" />
                    {actionLabel}
                </ButtonLink>
                {isPublished && (
                    <ButtonLink
                        to={ROUTES.practice(lesson.id)}
                        variant="primary"
                        aria-label={`Thực hành ${lesson.title}`}
                        className="w-full sm:w-auto"
                    >
                        <FiPlay aria-hidden="true" />
                        Thực hành
                    </ButtonLink>
                )}
            </div>
        </li>
    );
}
