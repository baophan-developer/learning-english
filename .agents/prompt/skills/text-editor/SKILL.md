# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: cài đặt và thiết lập bộ soạn thảo văn bản (rich text) bằng
Tiptap cho dự án, đặt trong `src/shared/components/rich-text/`, và tích hợp vào form qua React Hook Form.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2 tech stack, 5 phụ thuộc, 7 quy ước), `DESIGN.md`.
2. Skill `create-component` và `create-hook` trong `.agents/skills/` (áp dụng quy trình test của chúng).
3. `package.json`, `src/shared/components/`, `src/app/styles/index.css`, `tailwind.config.*`,
   `src/test/setup.ts` để biết cái gì ĐÃ có. Không làm lại, không ghi đè khi chưa nói rõ.
   Nếu thiếu `DESIGN.md` hoặc chưa có token style: DỪNG và báo, đề nghị chạy skill
   `setup-style-and-shared-components` trước.

# QUYẾT ĐỊNH ĐÃ CHỐT (người dùng sửa nếu cần)

- Sanitize HTML khi hiển thị: `RichTextViewer` render bằng Tiptap `editable: false`. KHÔNG thêm DOMPurify.
  (Đổi thành "dùng DOMPurify" nếu bạn muốn an toàn hơn với dữ liệu import từ file JSON.)
- Ảnh: cho chèn bằng URL hoặc chọn file (lưu base64). Giới hạn mỗi ảnh 500 KB.
- Phiên bản Tiptap: dùng bản ổn định mới nhất (v3.x), không dùng v2.

# QUY TẮC BẤT BIẾN

- Chỉ thêm các package Tiptap cần thiết cho danh sách tính năng bên dưới (và `@floating-ui/dom` nếu
  Tiptap yêu cầu). KHÔNG thêm thư viện khác (DOMPurify, plugin typography, thư viện ảnh/nén ảnh...)
  khi chưa được duyệt. Cập nhật mục tech stack trong `AGENTS.md` cho khớp những gì đã cài.
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, cấm class CSS riêng, cấm
  hard-code màu/kích thước tùy ý. Icon chỉ từ React Icons. Chữ giao diện tiếng Việt.
- Không dùng `any`. Không truy cập `localStorage` trực tiếp.
- `shared/` không import từ `features/` hay `app/`.

# BƯỚC 1: KIỂM TRA PHIÊN BẢN VÀ TÀI LIỆU (TRƯỚC KHI VIẾT CODE)

Tiptap v2 và v3 khác nhau đáng kể, nhiều ví dụ trên mạng đã lỗi thời. Phải làm:

1. Tra phiên bản ổn định mới nhất và tài liệu chính thức (tiptap.dev/docs) bằng công cụ tìm kiếm/đọc web
   nếu có. Nếu KHÔNG có công cụ tra cứu: DỪNG, nói rõ và hỏi người dùng phiên bản muốn dùng, không đoán.
2. Xác định rõ, theo đúng phiên bản sẽ cài:
    - StarterKit đã gồm những extension nào (v3 gồm Underline và Link, KHÔNG import thêm riêng).
    - Cách đăng ký bảng (v3 có thể dùng `TableKit` hoặc `Table, TableRow, TableCell, TableHeader` từ
      `@tiptap/extension-table`), màu chữ/tô nền (`@tiptap/extension-text-style`, `TextStyleKit`), highlight,
      text-align, image, placeholder, character-count (v3 nằm trong `@tiptap/extensions`).
    - Tùy chọn của `useEditor` (v3: `immediatelyRender`, `shouldRerenderOnTransaction`).
3. Ghi lại các phát hiện ngắn gọn ở đầu báo cáo cuối.
   Không sao chép code từ trí nhớ nếu chưa đối chiếu tài liệu của đúng phiên bản.

# BƯỚC 2: CÀI ĐẶT

Cài đúng các package cần thiết theo kết quả Bước 1 bằng trình quản lý gói của dự án
(xem lockfile: npm/pnpm/yarn). Ghi lại danh sách package và phiên bản đã cài.

# BƯỚC 3: CẤU TRÚC FILE

```
src/shared/components/rich-text/
├── extensions.ts            # danh sách extension dùng CHUNG cho Editor và Viewer
├── RichTextEditor.tsx       # soạn thảo (value/onChange dạng HTML)
├── RichTextViewer.tsx       # hiển thị chỉ đọc
├── Toolbar.tsx              # thanh công cụ
├── LinkDialog.tsx           # hộp thoại chèn/sửa liên kết
├── ImageDialog.tsx          # hộp thoại chèn ảnh (URL hoặc file)
├── contentStyles.ts         # hằng số chuỗi class Tailwind cho nội dung (dùng chung Editor/Viewer)
├── imageUtils.ts            # hàm thuần: kiểm tra loại/kích thước file, đọc file thành base64
├── *.test.ts(x)             # test cạnh từng file
└── index.ts                 # xuất công khai
src/shared/components/form/
└── RichTextField.tsx (+ test)   # bọc RichTextEditor bằng Controller của React Hook Form
```

Nếu `Button`, `Tooltip`, `Modal`, `Toolbar` của `shared/components/ui/` đã có thì DÙNG LẠI.
Nếu chưa có: viết bản tối thiểu ngay trong thư mục `rich-text/` dựa trên token, ghi chú trong báo cáo
rằng cần thay bằng component chung sau.

# BƯỚC 4: TÍNH NĂNG CẦN CÓ

Định dạng chữ: đậm, nghiêng, gạch chân, gạch ngang, mã nội dòng, tô nền (highlight), màu chữ.
Khối: đoạn văn, tiêu đề 1-3, danh sách chấm, danh sách số, trích dẫn, khối mã, đường kẻ ngang.
Căn lề: trái, giữa, phải, đều hai bên.
Chèn: liên kết (thêm/sửa/gỡ), ảnh (URL hoặc file), bảng (chèn, thêm/xóa hàng, thêm/xóa cột, xóa bảng).
Khác: hoàn tác/làm lại, xóa định dạng, placeholder khi rỗng, bộ đếm ký tự.
Phím tắt mặc định của Tiptap phải hoạt động (Ctrl/Cmd+B, I, U, Z...).

Quy tắc theo tính năng:

- Liên kết: chỉ chấp nhận `http`, `https`, `mailto`. TỪ CHỐI `javascript:` và các scheme khác. Link mở tab mới
  kèm `rel="noopener noreferrer"`.
- Ảnh: kiểm tra loại (png/jpeg/webp/gif) và kích thước tối đa 500 KB (hằng số đặt tên rõ, dễ đổi).
  Vượt giới hạn: hiển thị lỗi tiếng Việt, không chèn. Ghi chú trong báo cáo rủi ro: ảnh base64 làm phình
  dữ liệu lưu trong trình duyệt (giới hạn dung lượng localStorage), và đây là lý do có mức giới hạn.
- Bảng: nút thao tác bảng chỉ bật khi con trỏ đang ở trong bảng.
- Nút ở trạng thái đang bật phải phản ánh đúng (`aria-pressed`), nút không dùng được thì `disabled`.

# BƯỚC 5: CHI TIẾT KỸ THUẬT

`extensions.ts`: xuất một hàm hoặc mảng cấu hình dùng chung. Không đăng ký trùng extension đã có trong
StarterKit. Dùng mô hình dữ liệu sạch: nội dung lưu là chuỗi HTML.

`RichTextEditor`:

- Props: `value: string`, `onChange: (html: string) => void`, `placeholder?`, `disabled?`, `invalid?`,
  `maxLength?`, `className?`, `aria-label` hoặc `id`/`aria-describedby` để gắn nhãn từ form.
- Đồng bộ `value` từ ngoài vào editor (ví dụ khi form reset) mà KHÔNG gây vòng lặp cập nhật và không làm
  nhảy con trỏ: chỉ gọi `setContent` khi HTML mới khác HTML hiện tại của editor.
- Khi nội dung rỗng, `onChange` trả về chuỗi rỗng `''` chứ không phải `<p></p>`.
- Dùng đúng tùy chọn `useEditor` của phiên bản (v3: `shouldRerenderOnTransaction` để nút hiển thị đúng trạng thái;
  `immediatelyRender` chỉ cần khi có SSR, dự án này chỉ chạy ở trình duyệt).
- Hủy editor khi unmount, không rò rỉ listener.

`RichTextViewer`:

- Props: `html: string`, `className?`.
- Render bằng Tiptap `editable: false` với CÙNG `extensions` và `contentStyles` như Editor. Không dùng
  `dangerouslySetInnerHTML`.
- Link trong Viewer vẫn mở tab mới an toàn.

`contentStyles.ts`: một chuỗi class Tailwind áp lên vùng nội dung, dùng biến thể
`[&_h1]:...`, `[&_ul]:...`, `[&_table]:...` v.v. để tạo kiểu cho phần tử con, theo mục "rich-text" của DESIGN.md
(h1 = headline-lg Bitter, h2 = headline-md Bitter, h3 = title-lg; danh sách lề trái 24px; blockquote viền trái
3px primary; code dùng mono; link màu primary gạch chân; highlight nền secondary-container; bảng có viền
outline-variant; ảnh bo 8px, tối đa 100% chiều rộng). Không dùng `@apply`, không thêm plugin typography.
Style cho placeholder của Tiptap cũng làm bằng cách này (hoặc biến thể `[&_.is-editor-empty]...`).

`Toolbar`:

- Nhóm nút theo chức năng, ngăn cách bằng divider. Mỗi nút có `aria-label` tiếng Việt và tooltip kèm phím tắt.
- Trên mobile, toolbar cuộn ngang trong khung riêng, không làm cuộn ngang cả trang.
- Hoạt động bằng bàn phím (Tab, Enter/Space).

`RichTextField` (form/): bọc bằng `Controller`; hiển thị nhãn, lỗi từ Yup bên dưới, `aria-invalid`,
`aria-describedby`. KHÔNG chứa schema. Dùng được cả với `control` truyền vào lẫn `useFormContext`
(theo quy ước của các field khác trong `form/`).

# BƯỚC 6: TEST (BẮT BUỘC)

Theo skill `create-component` và `create-hook`. Vitest + React Testing Library + user-event.

Chuẩn bị môi trường: jsdom không đầy đủ cho ProseMirror (thiếu `getClientRects`, `getBoundingClientRect` của
`Range`, `elementFromPoint`...). Bổ sung polyfill/mock tối thiểu vào `src/test/setup.ts` và ghi chú lý do.

Cần test:

1. `imageUtils.test.ts` (hàm thuần): loại file hợp lệ/không hợp lệ, đúng giới hạn kích thước, vượt giới hạn.
2. `RichTextEditor.test.tsx`: hiển thị `value` ban đầu; gõ chữ gọi `onChange` với HTML; rỗng trả `''`;
   đổi `value` từ ngoài thì nội dung cập nhật; `disabled` không cho gõ; placeholder hiện khi rỗng.
3. `Toolbar` (qua Editor): bấm Đậm rồi gõ thì HTML có `<strong>`; nút phản ánh `aria-pressed`;
   chọn tiêu đề tạo `<h2>`; danh sách chấm/số; hoàn tác/làm lại; xóa định dạng.
4. `LinkDialog`: chấp nhận `https://...`, TỪ CHỐI `javascript:alert(1)` và hiển thị lỗi.
5. `ImageDialog`: URL hợp lệ chèn được; file vượt 500 KB bị từ chối kèm thông báo.
6. Bảng: chèn bảng, thêm hàng/cột, nút thao tác bảng bị vô hiệu khi con trỏ ngoài bảng.
7. `RichTextViewer.test.tsx`: hiển thị đúng nội dung; không thực thi script (đưa `<script>` và
   `<img onerror=...>` vào, khẳng định không xuất hiện trong DOM); link có `rel="noopener noreferrer"`.
8. `RichTextField.test.tsx`: dùng `useForm` trong test; giá trị ghi vào form; lỗi Yup hiển thị với
   `aria-invalid`; reset form cập nhật nội dung editor.
   Không snapshot, không kiểm tra tên class Tailwind. Test mô tả hành vi bằng tiếng Việt.
   Nếu một hành vi không thể test được trong jsdom dù đã polyfill: ghi rõ trong báo cáo và đề xuất cách
   kiểm tra thủ công, không bỏ qua im lặng.

# BƯỚC 7: KIỂM CHỨNG

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build` (chạy bằng lệnh của trình quản lý gói đang dùng)
2. Quét hard-code màu/kích thước tùy ý trong các file mới (kết quả phải rỗng).
3. Kiểm tra phụ thuộc: `shared/` không import `features/` hay `app/`.
4. Tạo một trang thử tạm (không commit) hoặc mô tả cách người dùng tự kiểm tra bằng mắt: gõ, định dạng,
   chèn bảng/ảnh/link, đổi dark mode, thu nhỏ về mobile.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI

1. Phiên bản Tiptap đã dùng và các phát hiện từ tài liệu (Bước 1).
2. Package đã cài (kèm phiên bản) và nội dung đã sửa trong `AGENTS.md`.
3. File đã tạo/sửa.
4. Kết quả từng lệnh kiểm chứng.
5. Tính năng chưa làm được hoặc làm khác yêu cầu, và lý do.
6. Rủi ro và việc người dùng cần làm tiếp (ví dụ: dung lượng ảnh base64, thay component tạm bằng component chung).
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
