import { render, screen } from "@testing-library/react";
import { Breadcrumb } from "./index";

describe("Breadcrumb", () => {
    it("renders linked ancestors and marks the current page", () => {
        render(
            <Breadcrumb
                items={[
                    { label: "Thư viện", href: "/library" },
                    { label: "Bài học", href: "/library/lesson" },
                    { label: "Từ vựng du lịch" },
                ]}
            />,
        );

        expect(
            screen.getByRole("navigation", { name: "Điều hướng đường dẫn" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Thư viện" })).toHaveAttribute(
            "href",
            "/library",
        );
        expect(screen.getByText("Từ vựng du lịch")).toHaveAttribute(
            "aria-current",
            "page",
        );
        expect(screen.getAllByRole("link")).toHaveLength(2);
    });

    it("supports a custom accessible navigation label", () => {
        render(
            <Breadcrumb label="Đường dẫn template" items={[{ label: "Template mới" }]} />,
        );

        expect(
            screen.getByRole("navigation", { name: "Đường dẫn template" }),
        ).toBeInTheDocument();
    });
});
