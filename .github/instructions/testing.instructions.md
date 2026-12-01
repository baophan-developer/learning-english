---
applyTo: "**/*.{test,spec}.{ts,tsx}"
---

# Quy ước viết test

- Dùng Jest + React Testing Library
- Test hành vi người dùng thấy, không test chi tiết cài đặt (state nội bộ, tên hàm)
- Truy vấn theo thứ tự ưu tiên: `getByRole` → `getByLabelText` → `getByText` → `getByTestId` (cuối cùng)
- Dùng `userEvent` thay vì `fireEvent`
- Mock ở ranh giới hệ thống (API, router), không mock component con không cần thiết
- Mỗi test độc lập, không phụ thuộc thứ tự chạy
- Đặt tên test mô tả hành vi: `it("hiển thị lỗi khi email không hợp lệ")`
- Cấu trúc Arrange → Act → Assert, cách nhau bằng dòng trống
- Phủ các trường hợp: bình thường, biên, lỗi, trạng thái rỗng
- File test đặt cạnh file nguồn: `Button.tsx` → `Button.test.tsx`
