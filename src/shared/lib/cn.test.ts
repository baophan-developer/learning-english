import { cn } from "./cn";

describe("cn", () => {
    it("keeps strings in order and skips empty values", () => {
        expect(cn("one", "", null, undefined, false, "two")).toBe("one two");
    });

    it("flattens arrays and includes enabled object keys", () => {
        expect(cn(["one", ["two", false]], { three: true, four: false })).toBe(
            "one two three",
        );
    });

    it("returns an empty string when no class is enabled", () => {
        expect(cn("", false, null, { hidden: false })).toBe("");
    });
});
