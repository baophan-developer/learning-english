import "@testing-library/jest-dom";
import { runInThisContext } from "node:vm";

if (typeof Request === "undefined") {
    Object.defineProperty(globalThis, "Request", {
        configurable: true,
        value: runInThisContext("Request"),
    });
}

if (typeof Response === "undefined") {
    Object.defineProperty(globalThis, "Response", {
        configurable: true,
        value: runInThisContext("Response"),
    });
}

if (typeof Headers === "undefined") {
    Object.defineProperty(globalThis, "Headers", {
        configurable: true,
        value: runInThisContext("Headers"),
    });
}

if (typeof AbortController !== "undefined") {
    Object.defineProperty(globalThis, "AbortController", {
        configurable: true,
        value: runInThisContext("AbortController"),
    });
    Object.defineProperty(globalThis, "AbortSignal", {
        configurable: true,
        value: runInThisContext("AbortSignal"),
    });
}

Object.defineProperty(window, "scrollTo", {
    configurable: true,
    value: jest.fn(),
});

// ProseMirror relies on layout APIs that jsdom does not implement.
if (!Range.prototype.getClientRects) {
    Object.defineProperty(Range.prototype, "getClientRects", {
        configurable: true,
        value: () => [] as unknown as DOMRectList,
    });
}

if (!Range.prototype.getBoundingClientRect) {
    Object.defineProperty(Range.prototype, "getBoundingClientRect", {
        configurable: true,
        value: () => new DOMRect(),
    });
}

if (!document.elementFromPoint) {
    Object.defineProperty(document, "elementFromPoint", {
        configurable: true,
        value: () => null,
    });
}

if (!HTMLDialogElement.prototype.showModal) {
    Object.defineProperty(HTMLDialogElement.prototype, "showModal", {
        configurable: true,
        value: function (this: HTMLDialogElement) {
            this.setAttribute("open", "");
        },
    });
}

if (!HTMLDialogElement.prototype.close) {
    Object.defineProperty(HTMLDialogElement.prototype, "close", {
        configurable: true,
        value: function (this: HTMLDialogElement) {
            this.removeAttribute("open");
        },
    });
}
