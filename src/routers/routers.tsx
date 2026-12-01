import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../components/layout/AppLayout";
import { CreatePage } from "../features/create";
import { NotFoundPage } from "../features/not-found";
import { PracticePage } from "../features/practice";

/**
 * Cấu hình router chính của ứng dụng.
 * Import router này trong App để gắn RouterProvider.
 */
export const router = createBrowserRouter([
	{
		path: "/",
		element: <AppLayout />,
		children: [
			{
				index: true,
				element: <Navigate to="/create" replace />,
			},
			{
				path: "create",
				element: <CreatePage />,
			},
			{
				path: "practice",
				element: <PracticePage />,
			},
			{
				path: "*",
				element: <NotFoundPage />,
			},
		],
	},
]);