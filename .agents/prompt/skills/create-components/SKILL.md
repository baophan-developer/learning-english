---
name: create-component
description: Dùng khi được yêu cầu tạo mới hoặc tách một React component (UI, form field, card, panel, dialog...). Quy định vị trí đặt file, quy ước code, và BẮT BUỘC viết kèm test cho component. Không dùng cho page-level route (xem AGENTS.md mục 3) hay hook (dùng skill create-hook).
---

# Skill: Tạo component

## Bước 0: Đọc trước khi làm

- Đọc `AGENTS.md` mục 5 (quy tắc phụ thuộc) và mục 7 (quy ước code).
- Tìm component tương tự đã có trong `src/shared/components/` và `src/features/<feature>/components/`.
  Nếu đã có thứ dùng được hoặc mở rộng được, TÁI SỬ DỤNG, không tạo trùng.

## Bước 1: Chọn vị trí đặt file

Trả lời lần lượt các câu hỏi, dừng ở câu đầu tiên trả lời "Có":

| Câu hỏi                                                                     | Nếu "Có" thì đặt ở                              |
| --------------------------------------------------------------------------- | ----------------------------------------------- |
| Là component dựng khung toàn app (header, sidebar, layout)?                 | `src/app/layouts/`                              |
| Có ≥2 feature dùng VÀ không chứa logic nghiệp vụ (Button, Modal, Badge...)? | `src/shared/components/ui/`                     |
| Là field bọc React Hook Form?                                               | `src/shared/components/form/`                   |
| Liên quan rich text?                                                        | `src/shared/components/rich-text/`              |
| Chỉ phục vụ một dạng câu hỏi cụ thể?                                        | `src/features/exercises/question-types/<dạng>/` |
| Còn lại                                                                     | `src/features/<feature>/components/`            |

Cấm:

- Tạo thư mục `src/pages/`.
- Đặt component có logic nghiệp vụ vào `shared/`.
- Import sâu vào feature khác. Chỉ import qua `features/<tên>/index.ts`.
- Trong `templates` hoặc `practice`, viết `if/switch` theo `question.type`. Phải render qua `registry.ts`.

Nếu không chắc vị trí, HỎI người dùng trước khi tạo file.

## Bước 2: Cấu trúc file

- Tên file = tên component, PascalCase: `TemplateCard.tsx`.
- Test đặt CẠNH file: `TemplateCard.test.tsx`.
- Component đơn giản: 1 file. Chỉ tạo thư mục riêng khi có từ 2 file con trở lên, và khi đó có `index.ts` export component chính.
- Mỗi file chỉ có 1 component chính được export.

## Bước 3: Viết component

- Function component, khai báo `interface <Name>Props` ngay trên component. Không dùng `any`.
- Không dùng `React.FC`. Gõ kiểu trực tiếp cho props.
- Class Tailwind gộp bằng `cn()` từ `@/shared/lib/cn`. Component nhận `className` tùy chọn khi phù hợp.
- Icon chỉ từ React Icons. Route lấy từ `ROUTES` trong `@/app/router/routes`, nhưng chỉ ở `app/` hoặc component cấp feature, không dùng trong `shared/`.
- Logic dài (>~15 dòng xử lý dữ liệu, state phức tạp) tách ra hook (skill `create-hook`) hoặc hàm thuần.
- Component không tự gọi `localStorage`. Truy cập dữ liệu qua store/service của feature.
- Mọi chữ hiển thị là tiếng Việt.
- Danh sách phải có empty state. Phần tải dữ liệu phải có loading state nếu bất đồng bộ.
- Truy cập được: dùng thẻ ngữ nghĩa (`button`, `label`, `ul`...). Nút chỉ có icon phải có `aria-label`. Input phải gắn `label`.
- Responsive: mobile-first, dùng `sm:`/`md:`/`lg:` khi cần.
- Nếu hiển thị HTML từ rich text, chỉ dùng `RichTextViewer`. Không dùng `dangerouslySetInnerHTML` trực tiếp.

## Bước 4: Viết test (BẮT BUỘC)

Mọi component mới phải có file test. Ngoại lệ duy nhất: component chỉ bọc layout thuần, không có props, state hay hành vi. Khi đó ghi rõ lý do trong phần báo cáo.

Công cụ: Vitest + React Testing Library + user-event. Dùng `renderWithProviders` từ `@/test/renderWithProviders` nếu component cần router/provider.

Các trường hợp tối thiểu:

1. **Render cơ bản**: hiển thị đúng nội dung khi nhận props hợp lệ.
2. **Biến thể props**: mỗi giá trị quan trọng của props (variant, disabled, loading...).
3. **Tương tác**: mỗi callback (`onClick`, `onChange`, `onSubmit`) được gọi đúng số lần và đúng tham số. Dùng `userEvent`, không dùng `fireEvent` trừ khi bất khả kháng.
4. **Trạng thái đặc biệt**: empty, loading, error nếu component có.
5. **Truy cập được**: tìm phần tử bằng `getByRole`/`getByLabelText`. Nếu phải dùng `getByTestId` thì phải có lý do.

Quy tắc viết test:

- Test hành vi người dùng thấy được, không test chi tiết cài đặt.
- KHÔNG snapshot test. KHÔNG kiểm tra class Tailwind.
- Mỗi test độc lập, không phụ thuộc thứ tự chạy.
- Component dùng Zustand: reset store về trạng thái ban đầu trong `beforeEach`.
- Dữ liệu mẫu tạo bằng hàm helper trong file test, không copy-paste object dài.
- Tên test mô tả hành vi, bằng tiếng Việt: `it('gọi onDelete khi bấm nút xóa', ...)`.

## Bước 5: Kiểm chứng

Chạy lần lượt và sửa đến khi sạch:

1. `npm run typecheck`
2. `npm run test -- <đường dẫn file test>`
3. `npm run lint` (nếu dự án có)

Không được báo "xong" nếu chưa chạy. Nếu không chạy được (thiếu môi trường, thiếu lệnh), nói rõ và liệt kê lệnh để người dùng tự chạy.

## Checklist hoàn thành

- [ ] Đặt đúng vị trí theo Bước 1, không phá quy tắc phụ thuộc
- [ ] Không có `any`, không có import sâu giữa các feature
- [ ] Có empty/loading state khi cần
- [ ] Nút icon có `aria-label`, input có label
- [ ] Có file `.test.tsx` cạnh component, đủ 5 nhóm ở Bước 4
- [ ] Typecheck và test đều chạy qua
- [ ] Không thêm thư viện ngoài danh sách

## Báo cáo cuối

Liệt kê: file đã tạo, lý do chọn vị trí, kết quả typecheck/test, và những gì chưa làm hoặc chưa chắc.

## Mẫu

- `templates/Component.tsx.md`
- `templates/Component.test.tsx.md`
