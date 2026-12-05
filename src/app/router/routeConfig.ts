import { FiBookOpen, FiPlus } from "react-icons/fi";
import { ROUTES } from "./routes";
import type { RouteHandle } from "./types";

export const APP_ROUTE_HANDLES = {
    home: {
        title: "Trang chủ",
        access: { permissions: ["library:read"] },
    },
    library: {
        title: "Thư viện bài học",
        nav: { label: "Thư viện bài học", icon: FiBookOpen, order: 2 },
        access: { permissions: ["library:read"] },
    },
    templates: {
        title: "Thư viện bài học",
        access: { permissions: ["template:read"] },
    },
    templateNew: {
        title: "Khởi tạo template",
        nav: { label: "Khởi tạo template", icon: FiPlus, order: 1 },
        access: { permissions: ["template:write"] },
    },
    templateEdit: {
        title: "Chỉnh sửa template",
        access: { permissions: ["template:write"] },
    },
    practice: {
        title: "Thực hành",
        activeNav: ROUTES.library,
        access: { permissions: ["practice:use"] },
    },
    demo: { title: "Thành phần nền tảng", access: {} },
} satisfies Record<string, RouteHandle>;

export const NAV_ROUTE_CONFIG = [
    { path: ROUTES.templateNew, handle: APP_ROUTE_HANDLES.templateNew },
    { path: ROUTES.library, handle: APP_ROUTE_HANDLES.library },
];
