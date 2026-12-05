import { seededShuffle } from "./seededShuffle";

describe("seededShuffle", () => {
    it("repeats the same order for a seed without changing its input", () => {
        const values = ["one", "two", "three", "four", "five"];

        const first = seededShuffle(values, 1234);

        expect(seededShuffle(values, 1234)).toEqual(first);
        expect(seededShuffle(values, 4321)).not.toEqual(first);
        expect(values).toEqual(["one", "two", "three", "four", "five"]);
    });
});
