import { Outlet } from "react-router-dom";
import { Header } from "./Header";

/**
 * Khung layout chung cho các trang của ứng dụng.
 * Dùng trong route cha để hiển thị Header và Outlet cho trang con.
 */
export function AppLayout() {
	return (
		<div className="app-layout">
			<Header />
			<main className="main-content">
				<Outlet />
			</main>
		</div>
	);
}