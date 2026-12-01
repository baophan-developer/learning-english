import { RouterProvider } from "react-router-dom";
import "./App.css";
import { router } from "./routers/routers";

/**
 * Component gốc của ứng dụng, cung cấp router cho toàn bộ UI.
 * Dùng làm entry component trong src/main.tsx.
 */
function App() {
	return <RouterProvider router={router} />;
}

export default App;
