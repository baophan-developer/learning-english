import { render, screen } from "@testing-library/react";
import { EmptyState } from "./index";

describe("EmptyState", () => {
    it("explains an empty collection and renders its action", () => {
        render(
            <EmptyState
                title="Chưa có bài học"
                description="Tạo bài học đầu tiên để bắt đầu."
                action={<button type="button">Tạo bài học</button>}
            />,
        );

        expect(
            screen.getByRole("heading", { name: "Chưa có bài học" }),
        ).toBeInTheDocument();
        expect(screen.getByText("Tạo bài học đầu tiên để bắt đầu.")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Tạo bài học" })).toBeEnabled();
    });
});
