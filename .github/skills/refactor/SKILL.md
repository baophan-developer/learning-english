---
name: refactor
description: "Refactor code đang chọn mà không đổi hành vi"
disable-model-invocation: true
---
Refactor ${selection} (hoặc ${file} nếu không chọn gì).

Mục tiêu: ${input:goal:Ví dụ tách hook, giảm lặp, dễ đọc hơn}

Nguyên tắc:

1. Không thay đổi hành vi bên ngoài (props, giá trị trả về, side effect)
2. Thay đổi nhỏ, từng bước; không đụng tới phần không liên quan
3. Tuân theo quy ước trong `.github/copilot-instructions.md`
4. Giữ test hiện có chạy đúng; chạy `npm run test` và `npm run lint` sau khi xong

Trước khi sửa, tóm tắt kế hoạch trong 3-5 gạch đầu dòng. Sau khi sửa, nêu những gì đã đổi và vì sao.
