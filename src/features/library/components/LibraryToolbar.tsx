import { FiSearch, FiX } from "react-icons/fi";
import { Select } from "@/shared/components/ui";
import type { LibraryLevelFilter } from "../hooks/useLibraryFilter";

interface LibraryToolbarProps {
    query: string;
    level: LibraryLevelFilter;
    visibleCount: number;
    onQueryChange: (value: string) => void;
    onLevelChange: (value: LibraryLevelFilter) => void;
}

function isLibraryLevel(value: string): value is LibraryLevelFilter {
    return (
        value === "all" ||
        value === "basic" ||
        value === "intermediate" ||
        value === "advanced"
    );
}

export function LibraryToolbar({
    level,
    onLevelChange,
    onQueryChange,
    query,
    visibleCount,
}: LibraryToolbarProps) {
    return (
        <section
            aria-label="Tìm kiếm và lọc bài học"
            className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-md lg:flex-row lg:items-end lg:justify-between"
        >
            <div className="relative min-w-0 flex-1">
                <FiSearch
                    aria-hidden="true"
                    className="pointer-events-none absolute left-gutter-md top-1/2 size-4 -translate-y-1/2 text-on-surface-variant"
                />
                <input
                    type="search"
                    aria-label="Tìm bài học"
                    placeholder="Tìm theo tên bài học hoặc chủ điểm ngữ pháp…"
                    value={query}
                    onChange={(event) => onQueryChange(event.currentTarget.value)}
                    className="min-h-11 w-full rounded-default border border-outline-variant bg-surface-container-lowest py-gutter-sm pl-10 pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
                {query && (
                    <button
                        type="button"
                        aria-label="Xóa nội dung tìm kiếm"
                        onClick={() => onQueryChange("")}
                        className="absolute right-gutter-sm top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-default text-on-surface-variant hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary"
                    >
                        <FiX aria-hidden="true" />
                    </button>
                )}
            </div>
            <div className="flex flex-col gap-gutter-md sm:flex-row sm:items-end">
                <Select
                    label="Cấp độ:"
                    value={level}
                    onChange={(event) => {
                        const nextLevel = event.currentTarget.value;
                        if (isLibraryLevel(nextLevel)) onLevelChange(nextLevel);
                    }}
                    className="min-w-52"
                >
                    <option value="all">Tất cả cấp độ</option>
                    <option value="basic">Cơ bản (A1-A2)</option>
                    <option value="intermediate">Trung bình (B1-B2)</option>
                    <option value="advanced">Nâng cao (C1)</option>
                </Select>
                <p
                    aria-live="polite"
                    className="whitespace-nowrap pb-gutter-sm text-body-sm text-on-surface-variant"
                >
                    Hiển thị {visibleCount} bài học
                </p>
            </div>
        </section>
    );
}
