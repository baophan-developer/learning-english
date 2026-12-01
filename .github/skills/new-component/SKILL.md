---
name: new-component
description: "Tạo React component mới theo đúng quy ước dự án"
disable-model-invocation: true
---

Tạo component React mới.

- Tên component: ${input:componentName:Ví dụ UserCard}
- Thuộc feature: ${input:feature:Ví dụ auth, hoặc "shared" cho component dùng chung}
- Mô tả chức năng: ${input:description:Component này làm gì}

Yêu cầu:

1. Đặt file đúng vị trí: `src/features/<feature>/components/` hoặc `src/components/ui/` nếu là shared
2. Tuân theo quy ước trong `.github/instructions/react-components.instructions.md`
3. Khai báo props bằng interface, xử lý đủ trạng thái loading/error/empty nếu có dữ liệu
4. Tạo kèm file test `<TênComponent>.test.tsx` với ít nhất 3 test case
5. Export qua `index.ts` của feature

Không thêm thư viện mới. Sau khi xong, liệt kê các file đã tạo.
