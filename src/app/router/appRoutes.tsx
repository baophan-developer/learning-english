import type { RouteObject } from "react-router-dom";
import { redirect } from "react-router-dom";
import { APP_ROUTE_HANDLES } from "./routeConfig";
import { ROUTES } from "./routes";
import { withAccess } from "./withAccess";
import { MainLayout } from "@/app/layouts/MainLayout";
import { RootLayout, PageLoader } from "@/app/layouts/RootLayout";
import { NotFoundPage } from "@/app/errors/NotFoundPage";
import { RouteErrorPage } from "@/app/errors/RouteErrorPage";

const pageRoutes: RouteObject[] = [
    withAccess(APP_ROUTE_HANDLES.home.access, {
        index: true,
        loader: () => redirect(ROUTES.library),
        handle: APP_ROUTE_HANDLES.home,
    }),
    withAccess(APP_ROUTE_HANDLES.library.access, {
        path: ROUTES.library,
        lazy: async () => {
            const { LibraryPage } = await import("@/features/library");
            return { Component: LibraryPage };
        },
        handle: APP_ROUTE_HANDLES.library,
    }),
    withAccess(APP_ROUTE_HANDLES.templates.access, {
        path: ROUTES.templates,
        loader: () => redirect(ROUTES.library),
        handle: APP_ROUTE_HANDLES.templates,
    }),
    withAccess(APP_ROUTE_HANDLES.templateNew.access, {
        path: ROUTES.templateNew,
        lazy: async () => {
            const { loadTemplateCreatePage } = await import("@/features/templates");
            return { Component: await loadTemplateCreatePage() };
        },
        handle: APP_ROUTE_HANDLES.templateNew,
    }),
    withAccess(APP_ROUTE_HANDLES.templateEdit.access, {
        path: ROUTES.templateEditPattern,
        loader: async ({ params }) => {
            const { getTemplateById } = await import("@/features/templates");
            if (!params.id || !getTemplateById(params.id)) {
                return redirect("/duong-dan-khong-ton-tai");
            }
            return null;
        },
        lazy: async () => {
            const { loadTemplateEditPage } = await import("@/features/templates");
            return { Component: await loadTemplateEditPage() };
        },
        handle: APP_ROUTE_HANDLES.templateEdit,
    }),
    withAccess(APP_ROUTE_HANDLES.practice.access, {
        path: ROUTES.practicePattern,
        loader: async ({ params }) => {
            const { getTemplateById } = await import("@/features/templates");
            const template = params.templateId
                ? getTemplateById(params.templateId)
                : undefined;
            if (!template) {
                throw new Response("Template not found", { status: 404 });
            }
            return {
                template,
                libraryHref: ROUTES.library,
                editHref: ROUTES.templateEdit(template.id),
                documentTitle: `Thực hành: ${template.title}`,
            };
        },
        lazy: async () => {
            const { PracticePage } = await import("@/features/practice");
            return { Component: PracticePage };
        },
        handle: APP_ROUTE_HANDLES.practice,
    }),
    withAccess(APP_ROUTE_HANDLES.demo.access, {
        path: ROUTES.demo,
        lazy: async () => {
            const { ComponentsDemoPage } = await import("@/features/demo");
            return { Component: ComponentsDemoPage };
        },
        handle: APP_ROUTE_HANDLES.demo,
    }),
    {
        path: "*",
        Component: NotFoundPage,
        handle: { title: "Không tìm thấy trang" },
    },
];

export function createAppRoutes(showErrorDetails = false): RouteObject[] {
    const routeErrorElement = <RouteErrorPage showDetails={showErrorDetails} />;

    return [
        {
            Component: RootLayout,
            HydrateFallback: PageLoader,
            errorElement: routeErrorElement,
            children: [
                {
                    Component: MainLayout,
                    errorElement: routeErrorElement,
                    children: [
                        {
                            errorElement: routeErrorElement,
                            children: pageRoutes,
                        },
                    ],
                },
            ],
        },
    ];
}

export const appRoutes = createAppRoutes();
