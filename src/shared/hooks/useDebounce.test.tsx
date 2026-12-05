import { act, renderHook } from "@testing-library/react";
import { useDebounce } from "./useDebounce";

describe("useDebounce", () => {
    afterEach(() => {
        jest.useRealTimers();
    });

    it("chỉ cập nhật giá trị sau thời gian chờ", () => {
        jest.useFakeTimers();
        const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
            initialProps: { value: "đầu" },
        });

        rerender({ value: "mới" });
        expect(result.current).toBe("đầu");

        act(() => {
            jest.advanceTimersByTime(299);
        });
        expect(result.current).toBe("đầu");

        act(() => {
            jest.advanceTimersByTime(1);
        });
        expect(result.current).toBe("mới");
    });
});
