import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { cn } from "@/shared/lib/cn";

export interface PaginationProps {
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
    className?: string;
}

type PaginationEntry = number | "ellipsis-start" | "ellipsis-end";

function getVisiblePages(page: number, pageCount: number): PaginationEntry[] {
    if (pageCount <= 7) {
        return Array.from({ length: pageCount }, (_, index) => index + 1);
    }

    if (page <= 4) return [1, 2, 3, 4, 5, "ellipsis-end", pageCount];
    if (page >= pageCount - 3) {
        return [
            1,
            "ellipsis-start",
            pageCount - 4,
            pageCount - 3,
            pageCount - 2,
            pageCount - 1,
            pageCount,
        ];
    }

    return [1, "ellipsis-start", page - 1, page, page + 1, "ellipsis-end", pageCount];
}

export function Pagination({
    className,
    onPageChange,
    page,
    pageCount,
}: PaginationProps) {
    if (pageCount < 1) return null;

    const currentPage = Math.min(Math.max(page, 1), pageCount);

    return (
        <nav
            aria-label="Phân trang"
            className={cn("flex flex-wrap items-center gap-gutter-xs", className)}
        >
            <button
                type="button"
                aria-label="Trang trước"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="inline-flex size-10 items-center justify-center rounded-default text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
                <FiChevronLeft aria-hidden="true" className="size-5" />
            </button>
            {getVisiblePages(currentPage, pageCount).map((entry) =>
                typeof entry === "number" ? (
                    <button
                        key={entry}
                        type="button"
                        aria-label={`Trang ${entry}`}
                        aria-current={entry === currentPage ? "page" : undefined}
                        onClick={() => onPageChange(entry)}
                        className={cn(
                            "inline-flex size-10 items-center justify-center rounded-default text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                            entry === currentPage &&
                                "bg-primary text-on-primary hover:bg-primary/90",
                        )}
                    >
                        {entry}
                    </button>
                ) : (
                    <span
                        key={entry}
                        aria-hidden="true"
                        className="inline-flex size-10 items-center justify-center text-on-surface-variant"
                    >
                        …
                    </span>
                ),
            )}
            <button
                type="button"
                aria-label="Trang tiếp theo"
                disabled={currentPage === pageCount}
                onClick={() => onPageChange(currentPage + 1)}
                className="inline-flex size-10 items-center justify-center rounded-default text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
                <FiChevronRight aria-hidden="true" className="size-5" />
            </button>
        </nav>
    );
}
