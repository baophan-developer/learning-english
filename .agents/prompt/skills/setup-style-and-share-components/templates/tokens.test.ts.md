```ts
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import config from "../../../tailwind.config";

const css = readFileSync(resolve(__dirname, "index.css"), "utf8");

function varsIn(block: string): Set<string> {
    return new Set([...block.matchAll(/--([a-z0-9-]+)\s*:/g)].map((m) => m[1]));
}

function extractBlock(selector: string): string {
    const start = css.indexOf(selector);
    if (start === -1) return "";
    const open = css.indexOf("{", start);
    const close = css.indexOf("}", open);
    return css.slice(open + 1, close);
}

// Lấy tên biến từ giá trị dạng rgb(var(--ten) / <alpha-value>)
function tokenVarsFromConfig(): string[] {
    const colors =
        (config.theme?.extend as { colors?: Record<string, string> })?.colors ?? {};
    return Object.values(colors)
        .map((v) => /var\(--([a-z0-9-]+)\)/.exec(v)?.[1])
        .filter((v): v is string => Boolean(v));
}

describe("design tokens", () => {
    const light = varsIn(extractBlock(":root"));
    const dark = varsIn(extractBlock(".dark"));
    const used = tokenVarsFromConfig();

    it("mọi token màu trong Tailwind đều có biến ở chế độ sáng", () => {
        expect(used.filter((t) => !light.has(t))).toEqual([]);
    });

    it("mọi token màu trong Tailwind đều có biến ở chế độ tối", () => {
        expect(used.filter((t) => !dark.has(t))).toEqual([]);
    });

    it("chế độ sáng và tối khai báo cùng một tập token", () => {
        expect([...light].sort()).toEqual([...dark].sort());
    });
});
```

Ghi chú: đường dẫn import và cách đọc file có thể cần chỉnh theo vị trí thực tế. Nếu `index.css` có nhiều khối `:root`
hoặc `.dark` lồng trong `@layer`, hãy điều chỉnh hàm `extractBlock` cho đúng.
