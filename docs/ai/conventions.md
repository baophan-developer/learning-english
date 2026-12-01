# Quy ước code

> Tài liệu bối cảnh cho Copilot. Phần ngắn gọn nằm trong `.github/copilot-instructions.md`, đây là bản chi tiết.

## Đặt tên

| Đối tượng        | Quy ước                  | Ví dụ           |
| ---------------- | ------------------------ | --------------- |
| Component        | PascalCase               | `UserCard.tsx`  |
| Hook             | camelCase, bắt đầu `use` | `useAuth.ts`    |
| Hàm / biến       | camelCase                | `formatDate`    |
| Hằng số          | UPPER_SNAKE_CASE         | `MAX_RETRY`     |
| Kiểu / interface | PascalCase               | `UserProfile`   |
| Thư mục          | kebab-case               | `user-profile/` |

## TypeScript

- Bật `strict`; không dùng `any`, dùng `unknown` rồi thu hẹp kiểu
- Ưu tiên `interface` cho object, `type` cho union và kiểu suy ra
- Dùng `import type` cho import chỉ có kiểu

## Cấu trúc một feature

```
features/<tên>/
├── components/
├── hooks/
├── services/
├── types.ts
└── index.ts      # chỉ export những gì bên ngoài được phép dùng
```

## Xử lý lỗi

- Lỗi API chuyển thành `ApiError` có mã và thông điệp
- Hiển thị lỗi thân thiện cho người dùng, log chi tiết cho dev
- Dùng Error Boundary ở cấp route

## Git

- Commit theo Conventional Commits: `feat:`, `fix:`, `refactor:`, `test:`, `docs:`
- Một PR cho một mục đích; mô tả rõ thay đổi và cách kiểm tra

## Thuật ngữ nghiệp vụ

| Thuật ngữ | Ý nghĩa |
| --------- | ------- |
|           |         |
