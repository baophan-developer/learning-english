import { render, screen } from "@testing-library/react";
import { PageHeader } from "./index";

describe("PageHeader", () => {
    it("renders a page title, description, eyebrow, and actions", () => {
        render(
            <PageHeader
                eyebrow="Thư viện"
                title="Bài học của tôi"
                description="Quản lý các template đã tạo."
                actions={<button type="button">Tạo bài học</button>}
            />,
        );

        expect(
            screen.getByRole("heading", { name: "Bài học của tôi", level: 1 }),
        ).toBeInTheDocument();
        expect(screen.getByText("Thư viện")).toBeInTheDocument();
        expect(screen.getByText("Quản lý các template đã tạo.")).toBeInTheDocument();
        expect(screen.getByRole("button", { name: "Tạo bài học" })).toBeInTheDocument();
    });
});
