import { RouterProvider } from "react-router-dom";
import { AppProviders } from "@/app/providers/AppProviders";
import { createAppRouter } from "@/app/router";
import { ToastViewport } from "@/shared/components/ui";

type AppRouter = ReturnType<typeof createAppRouter>;

const defaultRouter = createAppRouter();

interface AppProps {
    router?: AppRouter;
}

function App({ router = defaultRouter }: AppProps) {
    return (
        <AppProviders>
            <RouterProvider router={router} future={{ v7_startTransition: true }} />
            <ToastViewport />
        </AppProviders>
    );
}

export default App;
