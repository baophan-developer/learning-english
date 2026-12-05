import { Link } from "react-router-dom";
import { ROUTES } from "@/app/router/routes";
import { ErrorPageView } from "./ErrorPageView";

export function ForbiddenPage() {
    return (
        <ErrorPageView
            title="Bạn không có quyền truy cập trang này"
            description="Nếu bạn cho rằng đây là nhầm lẫn, hãy liên hệ người quản lý."
            actions={
                <Link
                    to={ROUTES.library}
                    className="inline-flex min-h-10 items-center justify-center rounded-default bg-primary px-gutter-md text-label-lg text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                    Về thư viện bài học
                </Link>
            }
        />
    );
}
