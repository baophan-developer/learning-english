import { fireEvent, render, screen } from "@testing-library/react";
import { Tabs, type TabsItem } from "./index";

const items: TabsItem[] = [
    { value: "overview", label: "Tổng quan", content: <p>Nội dung tổng quan</p> },
    { value: "lessons", label: "Bài học", content: <p>Danh sách bài học</p> },
    { value: "settings", label: "Cài đặt", content: <p>Tùy chỉnh</p> },
];

describe("Tabs", () => {
    it("renders the selected tab and its associated panel accessibly", () => {
        render(<Tabs items={items} defaultValue="lessons" label="Mục template" />);

        expect(screen.getByRole("tablist", { name: "Mục template" })).toBeInTheDocument();
        expect(screen.getByRole("tab", { name: "Bài học" })).toHaveAttribute(
            "aria-selected",
            "true",
        );
        expect(screen.getByRole("tabpanel")).toHaveTextContent("Danh sách bài học");
    });

    it("changes the active panel when a tab is selected", () => {
        const onValueChange = jest.fn();
        render(<Tabs items={items} onValueChange={onValueChange} />);

        fireEvent.click(screen.getByRole("tab", { name: "Bài học" }));

        expect(screen.getByRole("tab", { name: "Bài học" })).toHaveAttribute(
            "aria-selected",
            "true",
        );
        expect(screen.getByRole("tabpanel")).toHaveTextContent("Danh sách bài học");
        expect(onValueChange).toHaveBeenCalledWith("lessons");
    });

    it("supports arrow keys, Home, and End while skipping disabled tabs", () => {
        render(<Tabs items={[items[0], { ...items[1], disabled: true }, items[2]]} />);

        const firstTab = screen.getByRole("tab", { name: "Tổng quan" });
        firstTab.focus();
        fireEvent.keyDown(firstTab, { key: "ArrowRight" });
        expect(screen.getByRole("tab", { name: "Cài đặt" })).toHaveFocus();

        fireEvent.keyDown(screen.getByRole("tab", { name: "Cài đặt" }), { key: "Home" });
        expect(firstTab).toHaveFocus();
        fireEvent.keyDown(firstTab, { key: "End" });
        expect(screen.getByRole("tab", { name: "Cài đặt" })).toHaveFocus();
    });
});
