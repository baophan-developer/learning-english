import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import type { LessonSummary } from "../types";
import { LessonCard } from "./LessonCard";

const publishedLesson: LessonSummary = {
    id: "lesson-1",
    title: "Unit 4: Thì Hiện Tại Hoàn Thành",
    description: "Ôn cách dùng thì hiện tại hoàn thành.",
    level: "intermediate",
    status: "published",
    questionCount: 2,
    totalPoints: 30,
    updatedAt: "2026-12-05T09:00:00.000Z",
};

function CurrentPath() {
    const location = useLocation();
    return <output aria-label="Đường dẫn">{location.pathname}</output>;
}

describe("LessonCard", () => {
    it("shows editing and practice links for a published lesson", async () => {
        const user = userEvent.setup();
        render(
            <MemoryRouter initialEntries={["/library"]}>
                <LessonCard lesson={publishedLesson} />
                <CurrentPath />
            </MemoryRouter>,
        );

        expect(
            screen.getByRole("link", {
                name: `Chỉnh sửa ${publishedLesson.title}`,
            }),
        ).toHaveAttribute("href", "/templates/lesson-1/edit");
        expect(screen.getByText("Đã xuất bản")).toBeInTheDocument();
        const practiceLink = screen.getByRole("link", {
            name: `Thực hành ${publishedLesson.title}`,
        });
        expect(practiceLink).toHaveAttribute("href", "/practice/lesson-1");
        await user.click(practiceLink);
        expect(screen.getByLabelText("Đường dẫn")).toHaveTextContent(
            "/practice/lesson-1",
        );
    });

    it("shows only the continue-editing link for a draft", () => {
        render(
            <MemoryRouter>
                <LessonCard
                    lesson={{
                        ...publishedLesson,
                        status: "draft",
                        description: "",
                        level: undefined,
                    }}
                />
            </MemoryRouter>,
        );

        expect(
            screen.getByRole("link", {
                name: `Tiếp tục soạn ${publishedLesson.title}`,
            }),
        ).toHaveAttribute("href", "/templates/lesson-1/edit");
        expect(screen.queryByRole("button", { name: /Thực hành/ })).toBeNull();
        expect(screen.queryByText(publishedLesson.description)).toBeNull();
        expect(screen.getByText("Bản nháp")).toBeInTheDocument();
    });
});
