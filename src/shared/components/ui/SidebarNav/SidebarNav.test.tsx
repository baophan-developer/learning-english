import { render, screen } from "@testing-library/react";
import { SidebarNav } from "./index";

describe("SidebarNav", () => {
    it("renders navigation links and marks the active destination", () => {
        render(
            <SidebarNav
                label="Khu vực cá nhân"
                activeHref="/templates"
                items={[
                    { label: "Thư viện", href: "/library" },
                    { label: "Templates", href: "/templates" },
                    { label: "Thực hành", href: "/practice" },
                ]}
            />,
        );

        expect(
            screen.getByRole("navigation", { name: "Khu vực cá nhân" }),
        ).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Templates" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        expect(screen.getByRole("link", { name: "Thư viện" })).toHaveAttribute(
            "href",
            "/library",
        );
    });

    it("has no active item when no active destination is provided", () => {
        render(<SidebarNav items={[{ label: "Thư viện", href: "/library" }]} />);

        expect(screen.getByRole("link", { name: "Thư viện" })).not.toHaveAttribute(
            "aria-current",
        );
    });
});
