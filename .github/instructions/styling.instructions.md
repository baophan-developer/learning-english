---
applyTo: "src/**/*.{css,scss,tsx}"
---

# Quy ước styling

<!-- Chọn một phương án và xoá phần còn lại -->

## Nếu dùng Tailwind

- Dùng utility class, không viết CSS riêng trừ khi thật sự cần
- Sắp xếp class theo thứ tự: layout → spacing → typography → màu → trạng thái
- Dùng `cn()` (clsx + tailwind-merge) để gộp class có điều kiện
- Màu và spacing lấy từ theme, không dùng giá trị tuỳ ý như `w-[137px]` nếu tránh được

## Chung

- Các màu sắt phải được tạo thành biết trước khi sử dụng
- Thiết kế mobile-first, mở rộng bằng breakpoint
- Hỗ trợ dark mode qua biến theme, không hardcode màu
- Không dùng inline `style` trừ giá trị động (ví dụ vị trí, kích thước tính toán)
