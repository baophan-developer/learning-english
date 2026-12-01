Hãy tạo component `Modal` tại `src/components/ui/modal/`, bắt buộc dùng Tailwind CSS cho toàn bộ styling.
Đọc trước `.github/copilot-instructions.md` và `.github/instructions/styling.instructions.md`.

## Mục tiêu

Một Modal dùng chung, tái sử dụng được cho nhiều mục đích (form sửa, hộp xác nhận xoá...).
Chỉ tạo component và test. Chưa áp dụng vào các feature.

## Quy tắc Tailwind (BẮT BUỘC)

- Mọi style viết bằng **utility class của Tailwind** ngay trong `className`
- KHÔNG tạo file `.css` / `.module.css` riêng cho Modal
- KHÔNG dùng thuộc tính `style={{ ... }}` (trừ giá trị động không thể biểu diễn bằng class)
- KHÔNG dùng styled-components, emotion, hay `@apply` trong file CSS riêng
- KHÔNG dùng giá trị tuỳ ý như `w-[437px]` nếu có class chuẩn tương đương
- Gộp class có điều kiện bằng helper `cn()` (clsx + tailwind-merge); nếu dự án chưa có thì tạo ở `src/lib/cn.ts` và báo tôi
- Màu sắc, spacing lấy từ theme của dự án; hỗ trợ dark mode bằng tiền tố `dark:`
- Trước khi viết, kiểm tra phiên bản Tailwind trong `package.json` (v3 hay v4) và dùng cú pháp phù hợp. Chưa cài Tailwind thì dừng lại và báo tôi

## Cấu trúc file

```
src/components/ui/modal/
├── Modal.tsx           # Gắn các thành phần thành compound component
├── ModalRoot.tsx       # Portal + overlay + khung dialog + xử lý đóng/mở
├── ModalHeader.tsx     # Tiêu đề + nút đóng (X)
├── ModalBody.tsx       # Nội dung, cuộn được khi dài
├── ModalFooter.tsx     # Vùng chứa nút hành động
├── Modal.test.tsx
└── index.ts            # export { Modal }
```

## Compound component

```tsx
<Modal open={open} onClose={() => setOpen(false)} size="md">
  <Modal.Header>Sửa bài học</Modal.Header>
  <Modal.Body>...</Modal.Body>
  <Modal.Footer>
    <button type="button" onClick={...}>Huỷ</button>
    <button type="submit">Lưu</button>
  </Modal.Footer>
</Modal>
```

Export qua object `Modal` (`Modal.Header`, `Modal.Body`, `Modal.Footer`), cùng cách làm với `Form`.

## Props của `Modal` (root)

- `open: boolean`
- `onClose: () => void`
- `size?: "sm" | "md" | "lg"` (mặc định `md`), ánh xạ sang `max-w-sm | max-w-md | max-w-lg`
- `closeOnOverlayClick?: boolean` (mặc định `true`)
- `closeOnEsc?: boolean` (mặc định `true`)
- `children: ReactNode`
- `className?: string` để tinh chỉnh khung dialog, gộp bằng `cn()`

`Modal.Header` nhận `children` (tiêu đề) và hiển thị nút đóng (X) có `aria-label="Đóng"`.

## Hành vi bắt buộc

1. **Render qua Portal** (`createPortal` vào `document.body`) để không bị cắt bởi `overflow` của phần tử cha
2. **Overlay** phủ toàn màn hình, nền tối mờ; click vào overlay thì đóng (nếu `closeOnOverlayClick`). Click bên trong dialog thì KHÔNG đóng
3. **Phím Esc** đóng modal (nếu `closeOnEsc`)
4. **Khoá cuộn trang** (`body`) khi modal mở, khôi phục khi đóng hoặc khi component bị huỷ
5. **Focus**:
    - Khi mở: chuyển focus vào trong dialog (phần tử focus được đầu tiên, hoặc chính dialog)
    - Khi đang mở: Tab / Shift+Tab chỉ xoay vòng trong dialog (focus trap)
    - Khi đóng: trả focus về phần tử đã kích hoạt trước đó
6. **Không render gì** khi `open = false`
7. **Animation nhẹ** (mờ dần + phóng nhẹ) bằng class `transition`, `duration-*`, `opacity-*`, `scale-*` của Tailwind, không viết keyframes CSS riêng. Tôn trọng người dùng giảm chuyển động bằng `motion-reduce:transition-none`
8. **Responsive**: trên mobile dialog rộng gần hết màn hình, có lề hai bên; trên desktop theo `size`. Nội dung dài thì `ModalBody` cuộn bên trong (`max-h-[...]` + `overflow-y-auto`), không làm cả trang cuộn

## Accessibility

- Khung dialog có `role="dialog"`, `aria-modal="true"`
- `aria-labelledby` trỏ tới id của tiêu đề trong `Modal.Header` (dùng `useId()` + React Context để chia sẻ id giữa root và Header)
- Nút đóng có `aria-label`; mọi nút là `type="button"`
- Có thể dùng thẻ `<dialog>` gốc hoặc `div` + role, tuỳ bạn chọn, nhưng phải giải thích lý do ngắn gọn trong phần tóm tắt kế hoạch

## Ràng buộc

- TypeScript strict, không dùng `any`
- Không cài thư viện mới (Headless UI, Radix, react-modal...). Nếu thấy thật sự cần, hỏi tôi trước
- Không sửa các component trong `src/components/ui/` khác
- Không áp dụng Modal vào feature nào trong lần này
- Mỗi component một file, named export, props khai báo bằng interface

## Test (Vitest + React Testing Library)

Viết `Modal.test.tsx` phủ các trường hợp:

- `open = false` thì không render nội dung; `open = true` thì có `role="dialog"`
- Nhấn Esc gọi `onClose`; `closeOnEsc = false` thì không gọi
- Click overlay gọi `onClose`; click trong dialog thì không; `closeOnOverlayClick = false` thì không gọi
- Nhấn nút X gọi `onClose`
- Dialog có `aria-labelledby` trỏ đúng tiêu đề
- Focus chuyển vào dialog khi mở và quay lại nút kích hoạt khi đóng
- `body` bị khoá cuộn khi mở và được khôi phục khi đóng

## Cách làm việc

1. Kiểm tra `src/components/ui/` xem đã có Modal hoặc helper `cn` chưa, rồi tóm tắt kế hoạch trong 3-5 gạch đầu dòng
2. Tạo theo thứ tự: `cn` (nếu thiếu) → các phần của Modal → `Modal.tsx` + `index.ts` → test
3. Chạy `npm run test` và `npm run lint`, báo kết quả
4. Kiểm tra lần cuối: tìm trong thư mục `modal/` không có file CSS, không có `style=` nào ngoài trường hợp ngoại lệ đã nêu
5. Liệt kê các file đã tạo, sửa
