import { Link } from "react-router-dom";
import { FiHelpCircle } from "react-icons/fi";
import { ROUTES } from "@/app/router/routes";
import { ErrorPageView } from "./ErrorPageView";

export function NotFoundPage() {
    return (
        <ErrorPageView
            icon={FiHelpCircle}
            title="Không tìm thấy trang"
            description="Địa chỉ này không tồn tại hoặc trang đã được di chuyển."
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
