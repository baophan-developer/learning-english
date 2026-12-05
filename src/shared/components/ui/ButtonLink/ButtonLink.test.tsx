import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ButtonLink } from "./index";

describe("ButtonLink", () => {
    it("renders a navigable link with button styling", () => {
        render(
            <MemoryRouter>
                <ButtonLink to="/templates/new">Tạo bài học mới</ButtonLink>
            </MemoryRouter>,
        );

        expect(screen.getByRole("link", { name: "Tạo bài học mới" })).toHaveAttribute(
            "href",
            "/templates/new",
        );
    });
});
