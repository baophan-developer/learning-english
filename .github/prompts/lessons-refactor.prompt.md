Hãy refactor các form trong phần lesson (tính năng "Tạo câu hỏi") để dùng compound component
`Form` thay cho các thẻ input thuần đã viết trước đó.

Đọc trước:

- `.github/copilot-instructions.md`
- `.github/instructions/forms.instructions.md` (quy ước form, bắt buộc tuân theo)

## Mục tiêu

Mọi form trong `src/features/create/` phải dùng `Form.FormContainer` và `Form.TextField`
(React Hook Form + Controller) thay cho `<input>`, `useState` và logic validate viết tay.

KHÔNG thay đổi hành vi hay giao diện mà người dùng nhìn thấy, trừ những chỗ ghi rõ bên dưới.
KHÔNG thay đổi store (`lessonStore`) và mô hình dữ liệu.

## Bước 1: Khảo sát (chưa sửa gì)

1. Liệt kê tất cả form và input hiện có trong `src/features/create/components/`
   (dự kiến: `LessonForm.tsx`, `PairForm.tsx`, phần sửa inline trong `LessonList.tsx`
   và `PairList.tsx` nếu có)
2. Kiểm tra `src/components/ui/form/` đã có những component nào
3. Báo lại cho tôi: những form nào cần refactor, component nào còn thiếu

## Bước 2: Bổ sung component còn thiếu

Nếu `src/components/ui/form/` chưa có `Form`, `FormContainer`, `FieldWrapper`, `TextField`
thì tạo theo đúng mẫu trong `forms.instructions.md`.
Cần thêm thư viện thì báo tôi trước khi cài (`react-hook-form`, `@hookform/resolvers`, `zod`).

## Bước 3: Refactor từng form

Schema viết bằng yup, kiểu form suy ra bằng `InferType`, và truyền vào `useForm` qua `yupResolver`.

**`LessonForm` (tạo bài học)**

- Schema yup: `title` là `yup.string().trim().required("Vui lòng nhập tên bài học")`
- Dùng `Form.FormContainer` + `Form.TextField`
- Submit xong thì `reset()` và focus lại ô tên

**`PairForm` (thêm cặp câu)**

- Schema yup: `vietnamese` và `english` đều là `yup.string().trim().required(...)`
    - "Vui lòng nhập câu tiếng Việt"
    - "Vui lòng nhập câu tiếng Anh"
- Dùng `Form.TextField` cho cả hai ô
- Submit xong thì `reset()` và đưa focus về ô tiếng Việt (`form.setFocus("vietnamese")`)

**Các form sửa**

- Dùng chung schema yup với form tạo tương ứng, không viết lại
- Truyền giá trị hiện tại qua `defaultValues`; `reset()` khi mở lại form

Schema đặt tại `src/features/create/schemas.ts`. Ví dụ mẫu:

```ts
import * as yup from "yup";

export const pairSchema = yup.object({
	vietnamese: yup.string().trim().required("Vui lòng nhập câu tiếng Việt"),
	english: yup.string().trim().required("Vui lòng nhập câu tiếng Anh"),
});

export type PairFormValues = yup.InferType<typeof pairSchema>;
```

```ts
const form = useForm<PairFormValues>({
	resolver: yupResolver(pairSchema),
	defaultValues: {vietnamese: "", english: ""},
});
```

## Bước 4: Dọn dẹp

- Xoá các `useState` chỉ phục vụ giá trị input hoặc thông báo lỗi trong những form đã chuyển
- Xoá hàm validate viết tay không còn dùng
- Xoá import thừa
- Không còn `<input>`, `<textarea>` hay `register()` trong `src/features/create/`

## Bước 5: Giữ nguyên hành vi

Kiểm tra lại các hành vi đã có từ trước vẫn đúng:

- Enter để gửi form
- Lỗi hiển thị ngay dưới ô tương ứng, gắn bằng `aria-describedby`
- Không thêm được bài học hoặc cặp câu khi dữ liệu rỗng
- Chuỗi chỉ có khoảng trắng bị coi là rỗng
- Dữ liệu vẫn được lưu vào store và vẫn còn sau khi chuyển trang

## Bước 6: Test

- Chạy test hiện có của store; chúng phải vẫn pass mà không phải sửa
- Viết thêm test cho `PairForm` và `LessonForm` bằng React Testing Library:
    - Hiển thị lỗi khi submit form rỗng
    - Gọi callback/action đúng giá trị khi hợp lệ (đã trim)
    - Form được reset sau khi submit thành công
- Test cho `TextField` trong `ui/form` nếu chưa có: hiển thị label, hiển thị lỗi, `aria-invalid`

## Ràng buộc

- TypeScript strict, không dùng `any`
- Không sửa các component trong `src/components/ui/` ngoài thư mục `form/`
- Không sửa `PracticePage`
- Không thêm thư viện UI khác

## Cách làm việc

1. Sau Bước 1, tóm tắt kết quả khảo sát và kế hoạch trong 3-5 gạch đầu dòng, rồi tiếp tục
2. Làm từng form một, chạy `npm run lint` sau mỗi form
3. Cuối cùng chạy `npm run test` và `npm run lint`, báo kết quả
4. Liệt kê các file đã tạo, sửa, xoá
5. Nếu có chỗ hành vi buộc phải thay đổi, nêu rõ lý do thay vì tự quyết định âm thầm
