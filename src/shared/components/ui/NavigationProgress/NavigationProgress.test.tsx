import { fireEvent, screen, waitFor } from "@testing-library/react";
import { Outlet, useNavigate } from "react-router-dom";
import { renderWithProviders } from "@/test/renderWithProviders";
import { NavigationProgress } from "./index";

function NavigationShell() {
    const navigate = useNavigate();

    return (
        <>
            <NavigationProgress />
            <button type="button" onClick={() => navigate("/slow")}>
                Mở trang chậm
            </button>
            <Outlet />
        </>
    );
}

describe("NavigationProgress", () => {
    it("hiển thị khi route đang chờ loader và ẩn sau khi tải xong", async () => {
        let finishLoad: (() => void) | undefined;
        const slowRouteLoader = () =>
            new Promise<null>((resolve) => {
                finishLoad = () => resolve(null);
            });

        renderWithProviders(
            [
                {
                    Component: NavigationShell,
                    children: [
                        { index: true, Component: () => <p>Trang đầu</p> },
                        {
                            path: "slow",
                            loader: slowRouteLoader,
                            Component: () => <p>Trang đã tải</p>,
                        },
                    ],
                },
            ],
            ["/"],
        );

        fireEvent.click(screen.getByRole("button", { name: "Mở trang chậm" }));
        expect(await screen.findByRole("progressbar")).toBeInTheDocument();

        finishLoad?.();
        await screen.findByText("Trang đã tải");
        await waitFor(() => {
            expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
        });
    });
});
