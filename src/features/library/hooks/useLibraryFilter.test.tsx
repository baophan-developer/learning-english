import { act, renderHook, waitFor } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { useLibraryFilter } from "./useLibraryFilter";

function SearchLocation() {
    const location = useLocation();
    return <output aria-label="Địa chỉ">{location.search}</output>;
}

describe("useLibraryFilter", () => {
    it("debounces the query and stores query and level in the URL", async () => {
        jest.useFakeTimers();
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <MemoryRouter initialEntries={["/library"]}>
                {children}
                <SearchLocation />
            </MemoryRouter>
        );
        const { result } = renderHook(() => useLibraryFilter(), { wrapper });

        act(() => result.current.setQuery("thi hien tai"));
        act(() => result.current.setLevel("intermediate"));
        expect(result.current.query).toBe("thi hien tai");
        expect(result.current.debouncedQuery).toBe("");
        act(() => jest.advanceTimersByTime(200));
        expect(result.current.debouncedQuery).toBe("thi hien tai");

        await waitFor(() => {
            expect(document.querySelector("output")).toHaveTextContent(
                "?q=thi+hien+tai&level=intermediate",
            );
        });
        jest.useRealTimers();
    });

    it("ignores an unknown level and clears filters", async () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <MemoryRouter initialEntries={["/library?q=abc&level=unknown"]}>
                {children}
                <SearchLocation />
            </MemoryRouter>
        );
        const { result } = renderHook(() => useLibraryFilter(), { wrapper });

        expect(result.current.level).toBe("all");
        await waitFor(() => {
            expect(document.querySelector("output")).toHaveTextContent("?q=abc");
        });
        act(() => result.current.clearFilters());
        await waitFor(() => {
            expect(document.querySelector("output")).toHaveTextContent("");
        });
    });
});
