# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: xây dựng màn hình "Thư viện bài học" (`/library`): danh sách template đã tạo, tìm kiếm,
lọc theo cấp độ, và các nút Tạo bài học mới / Nhập / Xuất template (kèm logic nhập/xuất JSON). Làm theo đợt, mỗi đợt kết thúc
bằng kiểm chứng.

# PHẠM VI

LÀM:

- Màn hình `/library` (feature `library`).
- Bổ sung dữ liệu `Template`: `description`, `level`, `status` (Bước 3), và phần nhỏ trên màn hình soạn để nhập chúng.
- Nhập/xuất template bằng file JSON (logic và hộp thoại đặt ở feature `templates`, màn hình thư viện chỉ gọi qua public API).
  KHÔNG LÀM:
- Màn hình thực hành. Nút "Thực hành" chỉ HIỂN THỊ, KHÔNG gắn hành động, KHÔNG điều hướng, KHÔNG hiện thông báo gì khi bấm.
- Xóa/nhân bản template, sắp xếp do người dùng chọn, phân trang, mục "Kho câu hỏi", đăng nhập, `TemplateListPage`.
  Làm cả 3 đợt (Bước 7) theo thứ tự, kiểm chứng sau mỗi đợt, rồi DỪNG và báo cáo.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2, 4, 5, 7, 8), `DESIGN.md`, các skill trong `.agents/skills/`
   (`create-component`, `create-hook`, `setup-style-and-shared-components`). Áp dụng quy trình test của chúng.
2. Ảnh mockup `design/mockups/library.png` (nếu xem được ảnh). Nếu không xem được, dùng Bước 1.
   Các đường nét đứt, nhãn "Thư Viện Bài Học" ở góc trên và nút thích/không thích là chú thích của công cụ thiết kế, BỎ QUA.
3. Code hiện có: `src/app/` (layout, router), `src/shared/`, `src/features/exercises` và `src/features/templates`
   (types, schema, store), `src/test/`, `package.json`. Cái gì có rồi thì DÙNG LẠI, không làm lại, không ghi đè.
   DỪNG và báo người dùng nếu thiếu một trong: `DESIGN.md`, token style, layout chung, `useTemplateStore` và `Template` type
   (nghĩa là prompt của màn hình soạn template chưa được thực hiện).

# QUY TẮC BẤT BIẾN

- Chỉ dùng thư viện trong `AGENTS.md`. KHÔNG thêm thư viện (kể cả xử lý ngày giờ, tìm kiếm mờ, đọc/ghi file, dropzone).
- Form (nếu có): React Hook Form + Yup + `yupResolver`. Thông báo lỗi tiếng Việt.
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, class CSS riêng, màu/kích thước tùy ý.
  Icon chỉ từ React Icons. Không `any`. Route lấy từ `ROUTES`. Chữ giao diện tiếng Việt.
- Không dùng `<Route>`, `<Routes>`, `createRoutesFromElements`. Định tuyến bằng đối tượng route (data router) như layout chung.
- Phụ thuộc: app -> features -> shared. `library` chỉ import `templates` và `exercises` qua `features/<tên>/index.ts`.
  `templates` không import `library`. `shared` không import `features` hay `app`.
- Logic dữ liệu (lọc, chuẩn hóa tìm kiếm, định dạng ngày, parse/validate/gộp import, dựng file export) là hàm THUẦN, có test riêng.
- Truy cập storage qua `@/shared/lib/storage`. Dữ liệu import là dữ liệu KHÔNG TIN CẬY: bắt buộc qua Yup `stripUnknown`,
  không gộp/spread object thô vào dữ liệu đích. Tiêu đề và mô tả hiển thị dạng văn bản (React tự escape), không render HTML thô.

# BƯỚC 1: MÔ TẢ GIAO DIỆN (từ mockup)

Màn hình nằm trong `MainLayout` đã có. Mục "Thư viện bài học" trên thanh điều hướng ở trạng thái đang chọn.
Dùng token của DESIGN.md, KHÔNG sao chép số pixel trong ảnh.

## 1.1 Tiêu đề trang (PageHeader của shared)

- Tiêu đề serif lớn "Thư viện bài học".
- Mô tả: "Chọn một bài học từ danh sách bên dưới để tiếp tục chỉnh sửa template hoặc mở trang thực hành."
- Bên phải, từ trái sang phải: nút phụ "Nhập template" (icon `FiUpload`), nút phụ "Xuất template" (icon `FiDownload`),
  nút chính "Tạo bài học mới" (icon dấu cộng). Nút chính ở ngoài cùng bên phải. Mobile: các nút xuống hàng, nút chính trước.
  Quy ước icon theo góc nhìn người dùng: Nhập = tải tệp lên ứng dụng, Xuất = tải tệp xuống máy.
- "Tạo bài học mới" điều hướng `ROUTES` của `/templates/new`. Là liên kết thật (`Link` có kiểu nút), không phải `onClick` + `navigate`.

## 1.2 Thanh công cụ (một thẻ trắng viền mảnh, bo góc)

- Trái: ô tìm kiếm có icon kính lúp, placeholder "Tìm theo tên bài học hoặc chủ điểm ngữ pháp…", `type="search"`,
  `aria-label="Tìm bài học"`. Có nút xóa nhanh khi đang có chữ.
- Phải: nhãn "Cấp độ:" + ô chọn (select), rồi chữ nhỏ "Hiển thị {n} bài học" (vùng `aria-live="polite"`).
  Lựa chọn: "Tất cả cấp độ", "Cơ bản (A1-A2)", "Trung bình (B1-B2)", "Nâng cao (C1)".
- Mobile: xếp dọc, ô tìm kiếm chiếm hết chiều ngang.

## 1.3 Danh sách bài học

Danh sách `<ul>`; mỗi bài là một thẻ `<li>` (nền trắng, viền mảnh, bo 12px, đệm rộng rãi), cách nhau 16px.
Bố cục thẻ: cột trái icon, cột giữa nội dung, cột phải hành động.

- Icon: ô vuông bo góc ~40px, nền xám nhạt, icon sách mở cho bài đã xuất bản, icon tệp có bút cho bản nháp.
- Dòng 1: tiêu đề (đậm, tối đa 2 dòng, cắt bớt) + huy hiệu trạng thái cạnh bên:
  "Đã xuất bản" (nền xanh nhạt) hoặc "Bản nháp" (nền xám).
- Dòng 2: mô tả (màu phụ, tối đa 2 dòng). Không có mô tả thì ẩn dòng này.
- Dòng 3 (chữ nhỏ, màu phụ), các phần ngăn bằng dấu chấm giữa "·" (ẩn khỏi trình đọc màn hình):
  nhãn cấp độ (ví dụ "Trung bình (B1-B2)"; chưa có cấp độ thì bỏ phần này) · "{n} câu hỏi ({điểm} điểm)" · "Cập nhật {thời điểm}".
- Hành động:
    - Bài đã xuất bản: nút phụ "Chỉnh sửa" (icon bút) và nút chính "Thực hành" (icon tam giác play).
    - Bản nháp: chỉ một nút phụ "Tiếp tục soạn" (icon bút). KHÔNG có nút "Thực hành".
    - "Chỉnh sửa" và "Tiếp tục soạn" là liên kết tới `/templates/:id/edit`.
    - "Thực hành" là nút KHÔNG có hành động (xem Phạm vi).
    - Tên truy cập: `aria-label` bắt đầu bằng chữ hiển thị rồi tới tiêu đề bài, ví dụ "Chỉnh sửa Unit 4: Thì Hiện Tại Hoàn Thành".
- Trạng thái hover/focus của thẻ: viền đổi sang màu `primary` (mockup thể hiện ở thẻ đầu tiên, nền icon cũng chuyển xanh nhạt).
  Mockup tô nút "Thực hành" đậm ở thẻ đầu và nhạt ở các thẻ còn lại: hiểu là hiệu ứng hover. KHÔNG tô khác nhau theo vị trí,
  mọi nút "Thực hành" dùng một kiểu (nút chính).
- Mobile: hành động xuống dưới nội dung, nút chiếm đủ chiều ngang.
- Thứ tự cố định: `updatedAt` giảm dần (mới nhất trước), hòa thì theo `title`.

## 1.4 Thời điểm cập nhật

Hàm thuần `formatUpdatedAt(iso, now)`: cùng ngày -> "hôm nay, HH:mm" (24 giờ); ngày hôm trước -> "hôm qua";
còn lại (kể cả ngày ở tương lai do lệch đồng hồ) -> "dd/MM/yyyy". Chuỗi ISO không hợp lệ -> "không rõ".
Hiển thị: "Cập nhật " + kết quả. `now` truyền vào để test được. KHÔNG dùng `Intl` hay locale để định dạng (tránh khác biệt môi trường).
Điểm tổng định dạng một chữ số thập phân bằng dấu chấm ("12.0"), dùng hàm có sẵn trong `exercises` (đơn vị 0.1, tránh sai số).

## 1.5 Trạng thái đặc biệt

- Store chưa nạp xong (nếu storage nạp bất đồng bộ): hiển thị khung xương (Skeleton) 3 thẻ. Nếu store nạp đồng bộ thì bỏ qua.
- Chưa có bài học nào: Empty State "Chưa có bài học nào. Tạo bài học đầu tiên hoặc nhập từ file." với nút "Tạo bài học mới" và "Nhập template".
  Khi đó thanh công cụ (tìm kiếm/lọc) và nút "Xuất template" bị ẩn/vô hiệu hóa.
- Có bài nhưng bộ lọc không khớp: Empty State "Không tìm thấy bài học phù hợp." với nút "Xóa bộ lọc".

# BƯỚC 2: QUYẾT ĐỊNH ĐÃ CHỐT

(Người dùng sửa nếu muốn khác. Agent không tự đổi, cần đổi thì hỏi.)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | Trường mới của `Template` | `description: string` (mặc định `''`, tối đa 200 ký tự), `level?: 'basic' \| 'intermediate' \| 'advanced'`, `status: 'draft' \| 'published'` |
| 2 | Nhãn cấp độ | Hằng trong `templates/constants.ts`: basic "Cơ bản (A1-A2)", intermediate "Trung bình (B1-B2)", advanced "Nâng cao (C1)" |
| 3 | Đặt `status` thế nào | Màn hình soạn có nút "Lưu template" (đặt `published`, yêu cầu đủ điều kiện như trước: có tiêu đề, ít nhất 1 câu) và nút mới "Lưu bản nháp" (đặt `draft`, chỉ cần có tiêu đề, cho phép 0 câu hỏi). Sửa bài đã xuất bản rồi bấm "Lưu bản nháp" là chuyển về nháp |
| 4 | Tìm kiếm | Theo tiêu đề và mô tả, không phân biệt hoa/thường và dấu tiếng Việt ("thi hien tai" khớp "Thì Hiện Tại"; "đ" tương đương "d"). Làm trễ 200ms |
| 5 | Lưu bộ lọc | Lưu trên URL (`?q=...&level=...`) bằng `useSearchParams`, dùng `replace` để không làm đầy lịch sử. Giá trị `level` ngoài danh sách hợp lệ thì bỏ qua |
| 6 | Nút "Xuất template" | Mở hộp thoại chọn các template cần xuất, mặc định chọn tất cả (kể cả bản nháp). Bị vô hiệu hóa khi thư viện rỗng |
| 7 | Nhập trùng id | Một lựa chọn cho cả lần nhập: "Giữ cả hai" (mặc định: template nhập vào nhận id mới, tiêu đề thêm " (bản sao)") hoặc "Ghi đè" (thay thế template cùng id, có cảnh báo). Chỉ hiện lựa chọn khi có trùng |
| 8 | Thời gian khi nhập | Giữ nguyên `createdAt`; `updatedAt` đặt bằng thời điểm nhập (để bài nhập vào nổi lên đầu danh sách) |
| 9 | Giới hạn nhập | Tệp tối đa 5 MB và tối đa 200 template mỗi tệp |
| 10 | `/templates` | Không có `TemplateListPage`. Nếu route `/templates` đã tồn tại thì đổi thành chuyển hướng tới `/library`. Cập nhật `AGENTS.md` mục 3 cho khớp |
| 11 | Xóa template | Không làm trong prompt này |

# BƯỚC 3: DỮ LIỆU VÀ MIGRATION (templates)

- Cập nhật `templates/types.ts`, `templates/schema.ts` (thêm `description`, `level`, `status`; thông báo lỗi tiếng Việt, ví dụ
  "Mô tả tối đa 200 ký tự").
- `useTemplateStore`: tăng `version` của persist và viết hàm `migrate` từ phiên bản cũ: điền `description = ''`, `status = 'published'`,
  `level` bỏ trống. Có test cho migrate (dữ liệu cũ nguyên vẹn sau migrate, dữ liệu hỏng không làm crash).
- Thêm vào store hành động `importTemplates(items, strategy)` nguyên tử (hoặc tương đương): tính state mới, ghi một lần.
  Nếu ghi storage thất bại (ví dụ hết dung lượng) thì KHÔNG để state ở trạng thái nửa vời: hoàn tác và trả kết quả lỗi để giao diện báo
  "Không đủ dung lượng lưu trữ. Hãy xóa bớt bài học rồi thử lại." Nếu với cơ chế persist hiện tại không làm được việc hoàn tác an toàn,
  ghi rõ giới hạn trong báo cáo thay vì giấu đi.
- Màn hình soạn (bổ sung nhỏ, kèm cập nhật test hiện có):
    - Dưới ô "Tên bài học / Chủ đề" ở thẻ "Kiến thức bài học": ô "Mô tả ngắn" (Textarea, có bộ đếm ký tự /200) và ô chọn "Cấp độ"
      (tùy chọn, có mục "Chưa phân loại").
    - Header trang soạn: thêm nút phụ "Lưu bản nháp" theo quyết định #3. Phím tắt, trạng thái đang lưu, chuyển hướng sau khi lưu
      giữ nguyên như nút "Lưu template". Trang soạn khi mở một bài có `status = 'draft'` vẫn hoạt động bình thường.
    - Bản nháp tự động (store nháp, khôi phục nháp) KHÔNG đổi và KHÔNG liên quan tới `status`.
- Hằng `EXPORT_SCHEMA_VERSION` (số nguyên) trong `templates/constants.ts`, bắt đầu ở 2 (vì mô hình dữ liệu vừa thay đổi so với bản 1).

# BƯỚC 4: NHẬP/XUẤT (templates, hàm thuần + hộp thoại)

## 4.1 Định dạng file xuất

```json
{
    "format": "hoc-lieu-templates",
    "schemaVersion": 2,
    "exportedAt": "<ISO>",
    "templates": [
        /* Template[] đầy đủ, gồm cả status, level, description */
    ]
}
```

Tên file: `hoc-lieu-templates-YYYYMMDD.json` (ngày theo giờ địa phương). Nội dung định dạng 2 khoảng trắng. KHÔNG xuất bản nháp tự động.

## 4.2 `shared/lib/file.ts` (thêm nếu chưa có)

- `downloadJson(filename, data)`: tạo Blob, `URL.createObjectURL`, bấm một thẻ `<a>` tạm, rồi `URL.revokeObjectURL`.
- `readFileAsText(file, maxBytes)`: từ chối với lỗi có kiểu rõ ràng khi vượt giới hạn hoặc đọc thất bại.

## 4.3 Hàm thuần trong `templates/services/`

- `buildExportPayload(templates, now)` -> đối tượng như 4.1.
- `parseImportText(text)` -> kết quả có phân biệt:
    - Lỗi cấp tệp (chặn toàn bộ): không phải JSON ("Tệp không phải JSON hợp lệ"), sai `format`, thiếu `templates`
      hoặc không phải mảng, `schemaVersion` lớn hơn phiên bản hiện hành ("Tệp được tạo bởi phiên bản mới hơn của ứng dụng"),
      quá 200 template.
    - Với `schemaVersion` cũ hơn: chạy các hàm migrate theo từng bậc (v1 -> v2: điền mặc định như Bước 3).
    - Mỗi template được kiểm tra RIÊNG bằng `templateSchema` (`abortEarly: false`, `stripUnknown: true`): trả danh sách
      `valid: Template[]` và `invalid: { index, title?, errors: string[] }[]` (tối đa 3 lỗi mỗi mục, đã là tiếng Việt).
      Một template lỗi KHÔNG làm hỏng cả lần nhập.
- `planImport(existing, incoming, strategy, now, createId)` -> danh sách template sẽ ghi + thống kê (mới, bị ghi đè, thêm bản sao).
  Hàm thuần, nhận `now` và `createId` từ ngoài để test được.

## 4.4 Hộp thoại (đặt ở `templates/components/`, xuất qua `features/templates/index.ts`)

- `ExportTemplatesDialog`: danh sách có ô chọn từng template (tiêu đề, trạng thái, số câu hỏi) và "Chọn tất cả"; nút
  "Xuất {k} template" (vô hiệu khi k = 0). Xuất xong: đóng hộp thoại, Toast "Đã xuất {k} template".
- `ImportTemplatesDialog`: các trạng thái:
    1. Chọn tệp: vùng thả/chọn tệp (dùng File Upload của shared; nếu chưa có thì tạo bản dùng `<input type="file" accept=".json,application/json">`
       bọc trong nút, có thể thả tệp). Gợi ý: "Chọn tệp .json đã xuất từ ứng dụng".
    2. Đang đọc: trạng thái chờ (`role="status"`).
    3. Lỗi cấp tệp: Alert lỗi + nút "Chọn tệp khác".
    4. Xem trước: tóm tắt "Tìm thấy {n} template: {a} mới, {b} trùng id, {c} không hợp lệ"; danh sách template hợp lệ có ô chọn
       (mặc định chọn hết) kèm nhãn "Mới" hoặc "Trùng id"; mục không hợp lệ liệt kê riêng với lý do, không chọn được.
       Nếu có trùng id: hiện lựa chọn "Giữ cả hai" / "Ghi đè" (quyết định #7; "Ghi đè" có Alert cảnh báo).
    5. Nút "Hủy" và "Nhập {k} template" (vô hiệu khi k = 0). Thành công: đóng hộp thoại, Toast "Đã nhập {k} template".
       Lỗi lưu (hết dung lượng): hiển thị lỗi ngay trong hộp thoại, không đóng, không để dữ liệu nửa vời.
- Hộp thoại dùng Modal của shared: đóng bằng Esc, trả focus về nút gọi, `aria-labelledby`. Đặt lại trạng thái khi đóng.
- Hook điều phối nếu cần: `useImportTemplates`, `useExportTemplates` (theo skill `create-hook`).

# BƯỚC 5: LIBRARY (features/library)

Cấu trúc đề xuất, đối chiếu với cấu trúc đang có:

```
src/features/library/
├── index.ts                      # xuất LibraryPage
├── types.ts                      # LessonSummary
├── lib/
│   ├── toLessonSummary.ts        # Template -> LessonSummary (đếm câu, tổng điểm)
│   ├── filterLessons.ts          # lọc theo từ khóa + cấp độ, sắp xếp mặc định
│   ├── normalizeForSearch.ts     # NFD, bỏ dấu, đ->d, hạ chữ thường, gộp khoảng trắng
│   └── formatUpdatedAt.ts
├── hooks/useLibraryFilter.ts     # đồng bộ với URL, debounce 200ms
├── components/
│   ├── LibraryToolbar.tsx
│   ├── LessonList.tsx
│   ├── LessonCard.tsx            # props: lesson, onPractice? (KHÔNG truyền từ trang)
│   ├── LibraryEmptyState.tsx
│   └── LessonListSkeleton.tsx
└── pages/LibraryPage.tsx         # PageHeader + toolbar + danh sách + hai hộp thoại
```

- `LibraryPage` đọc danh sách qua public API của `templates`, chuyển thành `LessonSummary`, lọc, rồi hiển thị.
  Trang giữ trạng thái mở/đóng của hai hộp thoại; hộp thoại do `templates` cung cấp.
- `LessonCard` chỉ nhận `LessonSummary`, không biết store. Nút "Thực hành": render `Button` không có `onClick`; để một
  chú thích `TODO(practice)` ngắn ngay chỗ đó và liệt kê trong báo cáo. Prop `onPractice?` là điểm nối cho sau này.
- Route `/library` nạp lười `LibraryPage`, `handle.title = 'Thư viện bài học'`, `handle.nav` có sẵn từ layout. Đổi `/templates` theo quyết định #10.
- Component chung còn thiếu thì tạo ở `shared/components/ui|form` theo skill `setup-style-and-shared-components` (có test): `ButtonLink`
  (liên kết có kiểu nút, dùng `Link` của router), Badge, Select, Skeleton, Empty State, Checkbox, Radio, Alert, Toast, File Upload, Modal.
  Liệt kê trong báo cáo.

# BƯỚC 6: TRUY CẬP VÀ HIỆU NĂNG

- Mọi nút/liên kết thao tác được bằng bàn phím; focus nhìn thấy rõ. Thứ tự Tab: ô tìm kiếm, ô chọn cấp độ, các thẻ (Chỉnh sửa, Thực hành), rồi tới chân trang.
- Kết quả lọc thay đổi thì số lượng "Hiển thị {n} bài học" được đọc (vùng `aria-live`), KHÔNG cướp focus.
- Dùng `aria-hidden` cho dấu "·" và icon trang trí. Huy hiệu trạng thái là chữ, không chỉ dựa vào màu.
- Tính `LessonSummary` và lọc bằng `useMemo` theo `[templates, q, level]`. Không tính lại mỗi lần gõ chữ (dùng giá trị đã debounce).
- `line-clamp` là tiện ích có sẵn của Tailwind từ v3.3. Kiểm tra phiên bản đang cài, nếu thấp hơn thì cắt bớt bằng cách khác
  mà không thêm plugin.

# BƯỚC 7: CÁC ĐỢT LÀM VIỆC

| Đợt                   | Nội dung                                                                                                                                                                                                                              | Kết thúc khi                                                    |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| 1. Dữ liệu và dịch vụ | Bước 3 (kiểu, schema, migration, `importTemplates`, bổ sung màn hình soạn), `shared/lib/file.ts`, các hàm thuần của Bước 4.3, các hàm thuần của library (`toLessonSummary`, `filterLessons`, `normalizeForSearch`, `formatUpdatedAt`) | Test hàm thuần, store, màn hình soạn đã cập nhật qua; build qua |
| 2. Màn hình danh sách | Bước 1, 5, 6: trang, thanh công cụ, thẻ, trạng thái rỗng/khung xương, bộ lọc theo URL. Nút Nhập/Xuất hiển thị nhưng chưa mở hộp thoại                                                                                                 | Dùng được: xem, tìm, lọc, mở soạn/tạo mới                       |
| 3. Nhập/xuất          | Bước 4.4 và nối vào trang                                                                                                                                                                                                             | Xuất và nhập chạy trọn vòng (xuất rồi nhập lại được)            |

Làm tuần tự. Mỗi đợt chạy kiểm chứng (Bước 9) trước khi sang đợt sau.

# BƯỚC 8: TEST (BẮT BUỘC, theo skill create-component và create-hook)

Vitest + React Testing Library + user-event. Không snapshot, không kiểm tra tên class Tailwind. Tên test mô tả hành vi bằng tiếng Việt.
Tìm phần tử bằng role/label. Trang render bằng `createMemoryRouter` qua `renderWithProviders`.

1. `formatUpdatedAt`: cùng ngày, hôm qua, ngày khác, qua ranh giới tháng/năm, ngày tương lai, chuỗi ISO sai. Dựng ngày bằng thành phần
   địa phương (`new Date(năm, tháng-1, ngày, ...)`) để không phụ thuộc múi giờ máy chạy test.
2. `normalizeForSearch` và `filterLessons`: bỏ dấu, "đ", hoa/thường, khoảng trắng thừa, tìm trong mô tả, lọc cấp độ, kết hợp hai bộ lọc,
   sắp xếp theo `updatedAt` rồi `title`, danh sách rỗng, bài không có cấp độ chỉ hiện ở "Tất cả cấp độ".
3. `toLessonSummary`: đếm câu, tổng điểm không sai số (ví dụ 0.1 + 0.2), mô tả rỗng.
4. Migration store: dữ liệu cũ thêm đúng giá trị mặc định.
5. `parseImportText`: không phải JSON, sai `format`, `templates` không phải mảng, phiên bản mới hơn, quá 200 mục, phiên bản cũ được migrate,
   một mục hỏng không làm hỏng mục khác, trường lạ bị loại bỏ, thông báo lỗi tiếng Việt.
6. `planImport`: mới, trùng id với "Giữ cả hai" (id mới, hậu tố " (bản sao)"), trùng id với "Ghi đè", giữ `createdAt`, đặt `updatedAt` = now.
7. `buildExportPayload` và vòng lặp xuất -> nhập cho ra dữ liệu tương đương.
8. `useLibraryFilter` (`vi.useFakeTimers()`): debounce 200ms, đồng bộ URL, bỏ giá trị `level` không hợp lệ, "Xóa bộ lọc".
9. `LessonCard`: bài đã xuất bản có "Chỉnh sửa" (liên kết đúng `href`) và "Thực hành"; bản nháp chỉ có "Tiếp tục soạn", KHÔNG có "Thực hành";
   ẩn mô tả/cấp độ khi thiếu; bấm "Thực hành" không đổi URL và không gọi gì. `aria-label` đúng mẫu.
10. `LibraryPage`: hiển thị danh sách theo thứ tự mới nhất trước; gõ tìm kiếm thu hẹp danh sách và cập nhật "Hiển thị {n} bài học";
    chọn cấp độ; trạng thái rỗng (chưa có bài) và rỗng do lọc; "Tạo bài học mới" điều hướng `/templates/new`; nút "Xuất template" bị vô hiệu khi rỗng.
11. Hộp thoại xuất: mặc định chọn tất cả, bỏ chọn, "Xuất {k}" vô hiệu khi k = 0, gọi `downloadJson` với tên file và nội dung đúng (mock `downloadJson`).
12. Hộp thoại nhập: tệp hợp lệ, tệp hỏng, tệp có mục lỗi (hiển thị lý do), tệp có trùng id (hiện lựa chọn, kết quả đúng theo lựa chọn),
    nhập xong store được cập nhật và danh sách hiển thị bài mới, lỗi lưu hiển thị trong hộp thoại, Esc đóng và trả focus về nút gọi.
    jsdom thiếu `URL.createObjectURL` và `File.text()` ở một số phiên bản: mock/polyfill tối thiểu trong `src/test/setup.ts` và ghi chú lý do.
13. Màn hình soạn đã cập nhật: nhập mô tả/cấp độ được lưu; "Lưu bản nháp" cho phép 0 câu hỏi và đặt `status = 'draft'`;
    "Lưu template" đặt `status = 'published'` và vẫn yêu cầu ít nhất 1 câu.
    Hành vi không test được trong jsdom: ghi rõ trong báo cáo và nêu cách kiểm tra thủ công, không bỏ qua im lặng.

# BƯỚC 9: KIỂM CHỨNG SAU MỖI ĐỢT

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build` (dùng lệnh của trình quản lý gói đang dùng).
2. Quét (kết quả phải rỗng, trừ file test): `<Route[ >/]|<Routes|createRoutesFromElements`, `#hex` và `[Npx]` tùy ý trong `.tsx`, `any` mới,
   gọi `localStorage` trực tiếp, `dangerouslySetInnerHTML`.
3. Kiểm tra phụ thuộc: `library` chỉ import `templates` và `exercises` qua `index.ts`; `templates` không import `library`;
   `shared` không import `features` hay `app`.
4. Hướng dẫn người dùng kiểm tra bằng mắt: so với mockup (tiêu đề, ba nút, thanh công cụ, thẻ bài học, huy hiệu, hành động, hover),
   thu nhỏ về mobile, đổi sáng/tối, thao tác bằng bàn phím, xuất một tệp rồi xóa dữ liệu trình duyệt và nhập lại, thử nhập một tệp bị sửa tay.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI MỖI ĐỢT

1. Đợt đã hoàn thành và những gì còn lại.
2. File đã tạo/sửa, và nội dung đã cập nhật trong `AGENTS.md`.
3. Component chung tạo thêm.
4. Kết quả từng lệnh kiểm chứng.
5. Điểm khác mockup hoặc khác bảng ở Bước 2 (nếu có), kèm lý do.
6. Rủi ro và điều chưa chắc (dung lượng lưu trữ khi nhập tệp lớn, hoàn tác khi ghi lỗi, hành vi của jsdom).
7. Điểm nối cho sau này: vị trí `TODO(practice)`, việc cần làm khi có màn hình thực hành.
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
