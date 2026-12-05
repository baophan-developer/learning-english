import { fireEvent, screen, waitFor } from "@testing-library/react";
import { MainLayout } from "./MainLayout";
import { RootLayout } from "./RootLayout";
import { renderWithProviders } from "@/test/renderWithProviders";
import { APP_INFO } from "@/app/config/appInfo";

function TestPage({ title }: { title: string }) {
    return <h1>{title}</h1>;
}

function routes() {
    return [
        {
            Component: RootLayout,
            children: [
                {
                    Component: MainLayout,
                    children: [
                        {
                            path: "library",
                            Component: () => <TestPage title="Trang thư viện" />,
                            handle: { title: "Thư viện bài học" },
                        },
                        {
                            path: "templates/new",
                            Component: () => <TestPage title="Trang template mới" />,
                            handle: { title: "Khởi tạo template" },
                        },
                    ],
                },
            ],
        },
    ];
}

describe("MainLayout", () => {
    it("hiển thị khung chung, mục đang chọn và tiêu đề trang", async () => {
        renderWithProviders(routes(), ["/library"]);

        expect(screen.getByRole("banner")).toBeInTheDocument();
        expect(
            screen.getByRole("navigation", { name: "Điều hướng chính" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("main")).toBeInTheDocument();
        expect(screen.getByRole("contentinfo")).toHaveTextContent(
            `Phiên bản ${APP_INFO.version}`,
        );
        expect(screen.getByRole("link", { name: "Thư viện bài học" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        await waitFor(() => {
            expect(document.title).toBe(`Thư viện bài học | ${APP_INFO.name}`);
        });
    });

    it("đưa focus về main sau khi đổi trang và bật/tắt giao diện", async () => {
        renderWithProviders(routes(), ["/library"]);

        fireEvent.click(screen.getByRole("link", { name: "Khởi tạo template" }));
        await screen.findByRole("heading", { name: "Trang template mới" });
        await waitFor(() => {
            expect(screen.getByRole("main")).toHaveFocus();
        });

        const themeToggle = screen.getByRole("button", {
            name: "Chuyển sang giao diện tối",
        });
        fireEvent.click(themeToggle);
        expect(themeToggle).toHaveAttribute("aria-pressed", "true");
        expect(document.documentElement).toHaveClass("dark");
        document.documentElement.classList.remove("dark");
    });

    it("bỏ qua điều hướng và cho phép mở menu trên thiết bị nhỏ", async () => {
        renderWithProviders(routes(), ["/library"]);

        fireEvent.click(screen.getByRole("link", { name: "Bỏ qua điều hướng" }));
        expect(screen.getByRole("main")).toHaveFocus();

        fireEvent.click(screen.getByRole("button", { name: "Mở điều hướng" }));
        expect(screen.getByRole("dialog", { name: "Điều hướng" })).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("link", { name: "Khởi tạo template" })[1]);
        await waitFor(() => {
            expect(
                screen.queryByRole("dialog", { name: "Điều hướng" }),
            ).not.toBeInTheDocument();
        });
        expect(
            screen.getByRole("heading", { name: "Trang template mới" }),
        ).toBeInTheDocument();
    });
});
