import { FiBookOpen } from "react-icons/fi";
import { ROUTES } from "@/app/router/routes";
import { Button, ButtonLink, EmptyState } from "@/shared/components/ui";

interface LibraryEmptyStateProps {
    isFiltered: boolean;
    onClearFilters: () => void;
    onImport: () => void;
}

export function LibraryEmptyState({
    isFiltered,
    onClearFilters,
    onImport,
}: LibraryEmptyStateProps) {
    if (isFiltered) {
        return (
            <EmptyState
                icon={FiBookOpen}
                title="Không tìm thấy bài học phù hợp."
                action={
                    <Button variant="outline" onClick={onClearFilters}>
                        Xóa bộ lọc
                    </Button>
                }
            />
        );
    }

    return (
        <EmptyState
            icon={FiBookOpen}
            title="Chưa có bài học nào."
            description="Tạo bài học đầu tiên hoặc import từ tệp JSON."
            action={
                <div className="flex w-full flex-col-reverse justify-center gap-gutter-sm sm:w-auto sm:flex-row">
                    <Button variant="outline" onClick={onImport}>
                        Import template
                    </Button>
                    <ButtonLink to={ROUTES.templateNew}>
                        <span aria-hidden="true">+</span>
                        Tạo bài học mới
                    </ButtonLink>
                </div>
            }
        />
    );
}
