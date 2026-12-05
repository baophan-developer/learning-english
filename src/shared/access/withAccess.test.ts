jest.mock("./config", () => ({ ACCESS_CONTROL_ENABLED: true }));

import type { LoaderFunction, LoaderFunctionArgs, RouteObject } from "react-router-dom";
import { useAccessStore } from "./useAccessStore";
import type { CurrentUser } from "./types";
import { withAccess } from "@/app/router/withAccess";

describe("withAccess", () => {
    afterEach(() => {
        useAccessStore.getState().setCurrentUser(null);
    });

    it("trả lỗi 403 nếu người dùng không có quyền", async () => {
        const route = withAccess(
            { permissions: ["template:write"] },
            { path: "/template", Component: () => null },
        );
        const loader = getLoader(route);

        await expect(loader(loaderArgs())).rejects.toMatchObject({ status: 403 });
    });

    it("gọi loader gốc sau khi quyền được xác nhận", async () => {
        const currentUser: CurrentUser = {
            id: "teacher-1",
            name: "Giáo viên",
            roles: ["teacher"],
            permissions: ["template:write"],
        };
        useAccessStore.getState().setCurrentUser(currentUser);
        const originalLoader: LoaderFunction = jest.fn(async () => "đã tải");
        const route = withAccess(
            { permissions: ["template:write"] },
            {
                path: "/template",
                loader: originalLoader,
            },
        );
        const loader = getLoader(route);

        await expect(loader(loaderArgs())).resolves.toBe("đã tải");
        expect(originalLoader).toHaveBeenCalledTimes(1);
    });
});

function getLoader(route: RouteObject) {
    if (typeof route.loader !== "function") {
        throw new Error("Route cần có loader.");
    }

    return route.loader;
}

function loaderArgs(): LoaderFunctionArgs {
    return {
        request: new Request("https://example.test/template"),
        params: {},
    };
}
