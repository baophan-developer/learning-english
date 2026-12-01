---
applyTo: "src/**/*.tsx"
---

# Quy ước viết React component

- Một component chính cho mỗi file; tên file trùng tên component (`UserCard.tsx`)
- Khai báo props bằng `interface XxxProps`, đặt ngay phía trên component
- Dùng named export; chỉ dùng default export cho page được lazy load
- Giữ component nhỏ và tập trung; logic phức tạp tách ra custom hook
- Không gọi API trực tiếp trong component; dùng hook hoặc service của feature
- Với danh sách, luôn đặt `key` ổn định (id), không dùng index nếu danh sách có thể đổi thứ tự
- Chỉ dùng `useMemo` / `useCallback` khi có lý do đo được, không dùng mặc định
- Xử lý đủ 3 trạng thái: loading, error, empty
- Đảm bảo accessibility cơ bản: thẻ semantic, `alt` cho ảnh, `aria-label` cho nút chỉ có icon

## Cấu trúc file gợi ý

```tsx
import type {ReactNode} from "react";

interface ExampleProps {
	title: string;
	children?: ReactNode;
}

export function Example({title, children}: ExampleProps) {
	return (
		<section>
			<h2>{title}</h2>
			{children}
		</section>
	);
}
```
