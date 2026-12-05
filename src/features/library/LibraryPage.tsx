import { useMemo, useRef } from "react";
import { FiPlus } from "react-icons/fi";
import { ButtonLink, PageHeader } from "@/shared/components/ui";
import { ROUTES } from "@/app/router/routes";
import { ImportExportBar, useTemplateStore } from "@/features/templates";
import type { ImportExportBarHandle } from "@/features/templates";
import { filterLessons } from "./lib/filterLessons";
import { toLessonSummary } from "./lib/toLessonSummary";
import { LibraryEmptyState } from "./components/LibraryEmptyState";
import { LibraryToolbar } from "./components/LibraryToolbar";
import { LessonList } from "./components/LessonList";
import { useLibraryFilter } from "./hooks/useLibraryFilter";

export function LibraryPage() {
    const importExportRef = useRef<ImportExportBarHandle>(null);
    const templates = useTemplateStore((state) => state.templates);
    const { clearFilters, debouncedQuery, level, query, setLevel, setQuery } =
        useLibraryFilter();
    const summaries = useMemo(() => templates.map(toLessonSummary), [templates]);
    const lessons = useMemo(
        () => filterLessons(summaries, debouncedQuery, level),
        [debouncedQuery, level, summaries],
    );

    return (
        <div className="grid gap-section">
            <PageHeader
                title="Thư viện bài học"
                description="Chọn một bài học từ danh sách bên dưới để tiếp tục chỉnh sửa template hoặc mở trang thực hành."
                actions={
                    <div className="flex w-full flex-col-reverse gap-gutter-sm sm:w-auto sm:flex-row">
                        <ImportExportBar ref={importExportRef} />
                        <ButtonLink to={ROUTES.templateNew} className="w-full sm:w-auto">
                            <FiPlus aria-hidden="true" />
                            Tạo bài học mới
                        </ButtonLink>
                    </div>
                }
            />

            {templates.length === 0 ? (
                <LibraryEmptyState
                    isFiltered={false}
                    onClearFilters={clearFilters}
                    onImport={() => importExportRef.current?.openImport()}
                />
            ) : (
                <>
                    <LibraryToolbar
                        query={query}
                        level={level}
                        visibleCount={lessons.length}
                        onQueryChange={setQuery}
                        onLevelChange={setLevel}
                    />
                    {lessons.length > 0 ? (
                        <LessonList lessons={lessons} />
                    ) : (
                        <LibraryEmptyState
                            isFiltered
                            onClearFilters={clearFilters}
                            onImport={() => importExportRef.current?.openImport()}
                        />
                    )}
                </>
            )}
        </div>
    );
}
