import { NavLink } from "react-router-dom";

/**
 * Header chính chứa tên ứng dụng và điều hướng đến các trang chính.
 * Dùng tự động bên trong AppLayout.
 */
export function Header() {
	const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
		`nav-link${isActive ? " nav-link-active" : ""}`;

	return (
		<header className="app-header">
			<div className="header-inner">
				<span className="app-name">English Learning</span>
				<nav className="primary-nav" aria-label="Điều hướng chính">
					<NavLink className={navLinkClassName} to="/create">
						Tạo câu hỏi
					</NavLink>
					<NavLink className={navLinkClassName} to="/practice">
						Kiểm tra
					</NavLink>
				</nav>
			</div>
		</header>
	);
}