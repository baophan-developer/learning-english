import { render } from "@testing-library/react";
import {
    createMemoryRouter,
    RouterProvider,
    type RouteObject,
} from "react-router-dom";
import { useProfileStore } from "@/features/profile";
import type { UserProfile } from "@/features/profile";

export interface RenderWithProvidersOptions {
    profile?: UserProfile | null;
}

export function renderWithProviders(
    routes: RouteObject[],
    initialEntries: string[] = ["/"],
    options: RenderWithProvidersOptions = {},
) {
    const profile =
        options.profile === undefined ? defaultTestProfile : options.profile;
    useProfileStore.setState({ profile, hasHydrated: true });
    const router = createMemoryRouter(routes, {
        initialEntries,
    });
    return {
        router,
        ...render(
            <RouterProvider
                router={router}
                future={{ v7_startTransition: true }}
            />,
        ),
    };
}

const defaultTestProfile: UserProfile = {
    id: "test-profile",
    name: "Giáo viên kiểm thử",
    role: "teacher",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
};
