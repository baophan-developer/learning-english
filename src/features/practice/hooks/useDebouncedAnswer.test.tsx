import { act, renderHook } from "@testing-library/react";
import { useDebouncedAnswer } from "./useDebouncedAnswer";

describe("useDebouncedAnswer", () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it("commits the latest value after 400ms and flushes on demand", () => {
        const onCommit = jest.fn();
        const { result } = renderHook(() => useDebouncedAnswer({ value: "", onCommit }));

        act(() => {
            result.current.change("first");
            result.current.change("final");
            jest.advanceTimersByTime(399);
        });
        expect(onCommit).not.toHaveBeenCalled();

        act(() => jest.advanceTimersByTime(1));
        expect(onCommit).toHaveBeenLastCalledWith("final");

        act(() => result.current.change("blurred"));
        act(() => result.current.flush());
        expect(onCommit).toHaveBeenLastCalledWith("blurred");
    });

    it("commits a pending value on unmount", () => {
        const onCommit = jest.fn();
        const { result, unmount } = renderHook(() =>
            useDebouncedAnswer({ value: "", onCommit }),
        );
        act(() => result.current.change("saved"));

        unmount();

        expect(onCommit).toHaveBeenCalledWith("saved");
    });
});
