import { createId } from "./id";

describe("createId", () => {
    it("tạo mã định danh duy nhất theo định dạng UUID", () => {
        const first = createId();
        const second = createId();

        expect(first).toMatch(
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        );
        expect(second).not.toBe(first);
    });
});
