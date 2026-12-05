import { render, screen } from "@testing-library/react";
import { Badge } from "./index";

describe("Badge", () => {
    it("displays score and question metadata", () => {
        render(
            <>
                <Badge variant="primary">2 điểm</Badge>
                <Badge variant="secondary">Điền vào chỗ trống</Badge>
            </>,
        );

        expect(screen.getByText("2 điểm")).toBeInTheDocument();
        expect(screen.getByText("Điền vào chỗ trống")).toBeInTheDocument();
    });

    it("supports warning and outline states", () => {
        render(
            <>
                <Badge variant="warning">Đang chờ</Badge>
                <Badge variant="outline">Bản nháp</Badge>
            </>,
        );

        expect(screen.getByText("Đang chờ")).toBeInTheDocument();
        expect(screen.getByText("Bản nháp")).toBeInTheDocument();
    });
});
