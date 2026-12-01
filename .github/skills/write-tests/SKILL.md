---
name: write-tests
description: "Viết test cho file hoặc đoạn code đang chọn"
disable-model-invocation: true
---

Viết test cho ${file} (hoặc đoạn code đang được chọn).

Yêu cầu:

1. Tuân theo `.github/instructions/testing.instructions.md`
2. Liệt kê ngắn các trường hợp cần kiểm thử (bình thường, biên, lỗi, rỗng) trước khi viết code
3. Đặt file test cạnh file nguồn
4. Không sửa code nguồn; nếu phát hiện bug thì báo lại thay vì tự sửa
5. Chạy `npm run test` và báo kết quả

Nếu có phần code khó test, nêu rõ lý do và đề xuất cách cải thiện.
