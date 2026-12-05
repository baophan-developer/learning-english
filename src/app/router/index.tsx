import { createBrowserRouter } from "react-router-dom";
import { createAppRoutes } from "./appRoutes";

export function createAppRouter(basename = "/", showErrorDetails = false) {
    return createBrowserRouter(createAppRoutes(showErrorDetails), {
        basename,
    });
}
