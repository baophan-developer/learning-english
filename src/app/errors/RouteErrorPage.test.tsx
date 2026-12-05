import { screen } from "@testing-library/react";
import { MainLayout } from "@/app/layouts/MainLayout";
import { RootLayout } from "@/app/layouts/RootLayout";
import { renderWithProviders } from "@/test/renderWithProviders";
import { RouteErrorPage } from "./RouteErrorPage";

function renderRouteError(error: unknown, showDetails = false) {
    return renderWithProviders(
        [
            {
                Component: RootLayout,
                children: [
                    {
                        Component: MainLayout,
                        children: [
                            {
                                path: "error",
                                loader: () => {
                                    throw error;
                                },
                                Component: () => null,
                                errorElement: (
                                    <RouteErrorPage showDetails={showDetails} />
                                ),
                            },
                        ],
                    },
                ],
            },
        ],
        ["/error"],
    );
}

describe("RouteErrorPage", () => {
    it("hiển thị trang 404 và giữ lại khung chung", async () => {
        renderRouteError(new Response(null, { status: 404 }));

        expect(
            await screen.findByRole("heading", { name: "Không tìm thấy trang" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("banner")).toBeInTheDocument();
        expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });

    it("hiển thị thông báo 403 khi bị từ chối", async () => {
        renderRouteError(new Response(null, { status: 403 }));

        expect(
            await screen.findByRole("heading", {
                name: "Bạn không có quyền truy cập trang này",
            }),
        ).toBeInTheDocument();
    });

    it("gợi ý tải lại khi không tải được chunk và ẩn chi tiết ở production", async () => {
        renderRouteError(new Error("Failed to fetch dynamically imported module"));

        expect(
            await screen.findByRole("heading", { name: "Không tải được trang" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Tải lại trang" })).toBeInTheDocument();
        expect(screen.queryByText(/Failed to fetch/)).not.toBeInTheDocument();
    });

    it("hiển thị lỗi thường và chỉ lộ chi tiết khi được bật", async () => {
        renderRouteError(new Error("Lỗi kiểm thử"), true);

        expect(
            await screen.findByRole("heading", { name: "Đã có lỗi xảy ra" }),
        ).toBeInTheDocument();
        expect(screen.getByText(/Lỗi kiểm thử/)).toBeInTheDocument();
        expect(
            screen.getByRole("link", { name: "Về thư viện bài học" }),
        ).toBeInTheDocument();
    });
});
