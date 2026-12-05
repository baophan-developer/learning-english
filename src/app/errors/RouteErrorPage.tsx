import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { Button } from "@/shared/components/ui";
import { ROUTES } from "@/app/router/routes";
import { ErrorPageView } from "./ErrorPageView";
import { ForbiddenPage } from "./ForbiddenPage";
import { NotFoundPage } from "./NotFoundPage";

export interface RouteErrorPageProps {
    showDetails?: boolean;
}

export function RouteErrorPage({ showDetails = false }: RouteErrorPageProps) {
    const error = useRouteError();
    const isResponse = isRouteErrorResponse(error);
    const status = isResponse ? error.status : undefined;
    const errorMessage =
        error instanceof Error
            ? error.message
            : isResponse && typeof error.data === "string"
              ? error.data
              : "";
    const isChunkError =
        /failed to fetch dynamically imported module|importing a module script failed|unable to preload css/i.test(
            errorMessage,
        );

    if (status === 404) return <NotFoundPage />;
    if (status === 403) return <ForbiddenPage />;

    if (isChunkError) {
        return (
            <ErrorPageView
                title="Không tải được trang"
                description="Hãy kiểm tra kết nối mạng rồi thử lại."
                actions={
                    <Button onClick={() => window.location.reload()}>
                        Tải lại trang
                    </Button>
                }
                details={developmentDetails(error, showDetails)}
            />
        );
    }

    return (
        <ErrorPageView
            title="Đã có lỗi xảy ra"
            description="Đã xảy ra sự cố khi mở trang. Bạn có thể thử lại hoặc quay về thư viện."
            actions={
                <>
                    <Button onClick={() => window.location.reload()}>Thử lại</Button>
                    <Link
                        to={ROUTES.library}
                        className="inline-flex min-h-10 items-center justify-center rounded-default border border-outline-variant px-gutter-md text-label-lg text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        Về thư viện bài học
                    </Link>
                </>
            }
            details={developmentDetails(error, showDetails)}
        />
    );
}

function developmentDetails(error: unknown, showDetails: boolean) {
    if (!showDetails) return null;
    const detail =
        error instanceof Error ? (error.stack ?? error.message) : String(error);

    return (
        <details className="w-full text-left text-body-sm text-on-surface-variant">
            <summary className="cursor-pointer">Chi tiết kỹ thuật</summary>
            <pre className="mt-gutter-sm overflow-auto whitespace-pre-wrap rounded-default bg-surface-container p-gutter-md">
                {detail}
            </pre>
        </details>
    );
}
