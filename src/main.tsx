import { createRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { createAppRouter } from "./app/router";
import "./app/styles/index.css";

const router = createAppRouter(import.meta.env.BASE_URL, import.meta.env.DEV);

createRoot(document.getElementById("root")!).render(<App router={router} />);
