import { Link } from "react-router-dom";

/**
 * Trang hiển thị khi người dùng truy cập route không tồn tại.
 * Dùng thông qua export từ features/not-found/index.ts.
 */
export function NotFoundPage() {
	return (
		<section className="page-panel not-found" aria-labelledby="not-found-title">
			<h1 id="not-found-title">404 - Không tìm thấy trang</h1>
			<p>Đường dẫn bạn truy cập không tồn tại.</p>
			<Link className="home-button" to="/">
				Quay về trang chủ
			</Link>
		</section>
	);
}
