Hãy dựng layout và điều hướng chính cho ứng dụng English Learning.
Đọc `.github/copilot-instructions.md` trước để nắm stack và quy ước dự án.

## Mục tiêu

Tạo khung ứng dụng gồm header có 2 menu chính và vùng nội dung bên dưới.
Chỉ làm layout và điều hướng, chưa làm logic nghiệp vụ.

## Yêu cầu

### 1. Hai menu chính

| Menu        | Route       | Trang          |
| ----------- | ----------- | -------------- |
| Tạo câu hỏi | `/create`   | `CreatePage`   |
| Kiểm tra    | `/practice` | `PracticePage` |

- Truy cập `/` thì tự chuyển hướng sang `/create`
- Route không tồn tại thì hiển thị trang 404 đơn giản, có nút quay về trang chủ

### 2. Layout (`AppLayout`)

- Header cố định phía trên gồm: tên ứng dụng "English Learning" (bên trái) và 2 menu (bên phải)
- Menu đang được chọn phải nổi bật rõ (dùng `NavLink` và trạng thái active)
- Vùng nội dung chính nằm dưới header, có độ rộng tối đa hợp lý và căn giữa
- Dùng `<Outlet />` để hiển thị trang con
- Responsive: trên mobile, 2 menu vẫn hiển thị gọn, không bị tràn hoặc vỡ layout

### 3. Nội dung các trang (tạm thời)

Mỗi trang chỉ hiển thị tiêu đề và một dòng mô tả ngắn:

- `CreatePage`: tiêu đề "Tạo câu hỏi", mô tả "Tạo bài học gồm các cặp câu tiếng Việt và tiếng Anh."
- `PracticePage`: tiêu đề "Kiểm tra", mô tả "Nhập bản dịch tiếng Anh cho từng câu."

### 4. Cấu trúc file

- `src/routers/routers.tsx` : khai báo routes
- `src/App.tsx` : gắn router
- `src/components/layout/AppLayout.tsx` và `Header.tsx`
- `src/features/create/pages/CreatePage.tsx`
- `src/features/practice/pages/PracticePage.tsx`
- `src/features/not-found/pages/NotFoundPage.tsx`
- Mỗi feature export qua `index.ts`

### 5. Ràng buộc

- Sử dụng createBrowserRouter
- Dùng React Router (nếu chưa cài, hãy báo tôi trước khi cài)
- TypeScript strict, không dùng `any`
- Tuân theo quy ước styling của dự án, không thêm thư viện UI khác
- Đảm bảo accessibility cơ bản: thẻ `<header>`, `<nav>`, `<main>`, có `aria-label` cho `<nav>`
- Không viết logic tạo bài học hay chấm điểm

## Cách làm việc

1. Trước khi viết code, tóm tắt kế hoạch trong 3-5 gạch đầu dòng
2. Sau khi xong, liệt kê các file đã tạo hoặc sửa
3. Chạy `npm run lint` và báo kết quả
