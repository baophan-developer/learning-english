---
applyTo: "src/**/services/**/*.ts,src/services/**/*.ts,src/**/hooks/use*.ts"
---

# Quy ước gọi API và service

- Mọi request đi qua client chung ở `src/services/` (base URL, header, xử lý lỗi tập trung)
- Mỗi hàm service có kiểu trả về rõ ràng; định nghĩa kiểu request/response trong `types.ts` của feature
- Validate dữ liệu từ server bằng schema (ví dụ Zod) trước khi dùng
- Lỗi: ném lỗi có kiểu (ví dụ `ApiError`), không nuốt lỗi bằng `catch` rỗng
- Hook dữ liệu (`useXxx`) bao service bằng TanStack Query; component không gọi service trực tiếp
- Không log dữ liệu nhạy cảm (token, mật khẩu, thông tin cá nhân)
- Dùng `AbortController` cho request có thể bị bỏ giữa chừng
- URL và key lấy từ `import.meta.env`, không hardcode
