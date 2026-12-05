import { Component, type ErrorInfo, type ReactNode } from "react";
import { ROUTES } from "@/app/router/routes";

interface AppErrorBoundaryProps {
    children: ReactNode;
}

interface AppErrorBoundaryState {
    hasError: boolean;
}

export class AppErrorBoundary extends Component<
    AppErrorBoundaryProps,
    AppErrorBoundaryState
> {
    state: AppErrorBoundaryState = { hasError: false };

    static getDerivedStateFromError(): AppErrorBoundaryState {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Ứng dụng gặp lỗi ngoài bộ định tuyến.", error, errorInfo);
    }

    render() {
        if (!this.state.hasError) return this.props.children;

        return (
            <main
                role="alert"
                className="grid min-h-screen content-center justify-items-center gap-gutter-md bg-background px-page-margin text-center text-on-background"
            >
                <h1 tabIndex={-1} className="font-serif text-headline-lg outline-none">
                    Ứng dụng tạm thời không thể hiển thị
                </h1>
                <p className="text-body-md text-on-surface-variant">
                    Hãy thử tải lại trang hoặc quay về thư viện bài học.
                </p>
                <div className="flex flex-wrap justify-center gap-gutter-sm">
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="min-h-10 rounded-default bg-primary px-gutter-md text-label-lg text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        Tải lại trang
                    </button>
                    <a
                        href={ROUTES.library}
                        className="inline-flex min-h-10 items-center rounded-default border border-outline-variant px-gutter-md text-label-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        Về thư viện bài học
                    </a>
                </div>
            </main>
        );
    }
}
