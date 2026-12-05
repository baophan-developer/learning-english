import { Skeleton } from "@/shared/components/ui";

export function LessonListSkeleton() {
    return (
        <ul aria-label="Đang tải bài học" className="grid gap-gutter-md">
            {Array.from({ length: 3 }, (_, index) => (
                <li
                    key={index}
                    className="flex gap-gutter-md rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg"
                >
                    <Skeleton
                        variant="rectangular"
                        className="size-11 min-h-0 shrink-0"
                    />
                    <div className="grid min-w-0 flex-1 gap-gutter-sm">
                        <Skeleton className="w-1/2" />
                        <Skeleton lines={2} />
                        <Skeleton className="w-2/3" />
                    </div>
                </li>
            ))}
        </ul>
    );
}
