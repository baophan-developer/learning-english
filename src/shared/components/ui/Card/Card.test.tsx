import { render, screen } from "@testing-library/react";
import { Card } from "./index";

describe("Card", () => {
    it("renders its content as an article", () => {
        render(
            <Card>
                <h2>Bài học tiếng Anh</h2>
                <p>8 câu hỏi</p>
            </Card>,
        );

        expect(screen.getByRole("article")).toHaveTextContent("Bài học tiếng Anh");
        expect(screen.getByText("8 câu hỏi")).toBeInTheDocument();
    });

    it("supports interactive and outlined presentations", () => {
        render(
            <>
                <Card variant="interactive" aria-label="Thẻ có thể mở">
                    Bài học A
                </Card>
                <Card variant="outlined">Bài học B</Card>
            </>,
        );

        expect(
            screen.getByRole("article", { name: "Thẻ có thể mở" }),
        ).toBeInTheDocument();
        expect(screen.getByText("Bài học B")).toBeInTheDocument();
    });
});
