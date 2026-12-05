# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: xây dựng chức năng Import/Export template bằng tệp JSON (logic, hai modal), kèm màn hình
"Kho template" (`/templates`) là nơi đặt chức năng này, rồi dùng lại ở màn hình Thư viện. Làm theo đợt, mỗi đợt kết thúc bằng kiểm chứng.

# PHẠM VI

LÀM:

- Logic Import/Export (hàm thuần, hành động store), modal "Import template bài học", modal "Export template".
- Component `ImportExportBar` (hai nút + hai modal) dùng chung cho Kho template và Thư viện.
- Màn hình Kho template: tìm kiếm, lọc trạng thái, danh sách template, các nút trên tiêu đề trang.
- Route `/templates` và mục điều hướng "Kho template".
  KHÔNG LÀM:
- Xóa/nhân bản template, export từng thẻ, import nhiều tệp một lần, import từ URL/clipboard, hợp nhất theo từng câu hỏi,
  nén/mã hóa tệp, đồng bộ đám mây, hoàn tác sau khi ghi đè.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2, 3, 4, 5, 7, 8), `DESIGN.md`, các skill trong `.agents/skills/`
   (`create-component`, `create-hook`, `setup-style-and-shared-components`). Áp dụng quy trình test của chúng.
2. Ảnh mockup `design/mockups/template-store-import.png` (nếu xem được ảnh). Nếu không xem được, dùng Bước 1. Phần nền mờ phía sau modal là màn
   hình Kho template. Đường nét đứt, nhãn góc trên, nút thích/không thích (nếu có) là chú thích của công cụ thiết kế, BỎ QUA.
3. Code hiện có. ĐẶC BIỆT kiểm tra xem prompt "Thư viện bài học" đã tạo các thứ sau chưa:
   `ImportTemplatesDialog`, `ExportTemplatesDialog`, `useImportTemplates`, `useExportTemplates`, `parseImportText`, `planImport`, `buildExportPayload`,
   `importTemplates` trong `useTemplateStore`, `downloadJson`, `readFileAsText`, `EXPORT_SCHEMA_VERSION`. Nếu ĐÃ có: SỬA cho khớp mockup và
   quyết định ở Bước 2, KHÔNG viết lại song song, KHÔNG để hai bản cùng tồn tại. Nếu CHƯA có: tạo mới theo Bước 3 và 5.
   Đọc thêm `src/app/` (layout, router, `ROUTES`, `MainNav`), `src/shared/`, `src/features/exercises` và `templates`, `library`, `src/test/`, `package.json`.
   DỪNG và báo người dùng nếu thiếu: `DESIGN.md`, token style, layout chung, `Template` type và `useTemplateStore`, hoặc `Modal` dùng chung.

# QUY TẮC BẤT BIẾN

- Chỉ dùng thư viện trong `AGENTS.md`. KHÔNG thêm thư viện (đọc/ghi tệp, dropzone, zip, slugify, ngày giờ...).
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, class CSS riêng, màu/kích thước tùy ý. Icon chỉ từ React Icons.
  Không `any`. Route lấy từ `ROUTES`. Chữ giao diện tiếng Việt, ngoại trừ các nhãn "Import"/"Export" theo mockup (quyết định #6).
- Không dùng `<Route>`, `<Routes>`, `createRoutesFromElements`. Route là đối tượng, nạp lười bằng `lazy`, theo layout chung.
- Phụ thuộc: app -> features -> shared. `templates` KHÔNG import `library`; `library` import `templates` qua `features/templates/index.ts`.
  Hàm dùng chung cho cả hai (định dạng thời điểm, chuẩn hóa chuỗi tìm kiếm, chuẩn hóa tên) phải nằm trong `shared/lib`: nếu đang ở
  `library/lib` hoặc `exercises/lib` thì DI CHUYỂN xuống `shared/lib` (kèm test) và sửa import ở nơi dùng, không sao chép.
- Dữ liệu trong tệp import là dữ liệu KHÔNG TIN CẬY: bắt buộc qua Yup (`stripUnknown`), dựng đối tượng đích bằng cách chép TỪNG trường đã
  kiểm tra, KHÔNG `Object.assign`/spread đối tượng thô vào dữ liệu đích. Chuỗi hiển thị dạng văn bản (React tự escape). HTML của "kiến thức" chỉ hiển thị
  qua `RichTextViewer`.
- Logic (kiểm tra tệp, phân tích, kế hoạch import, dựng tệp export, đặt tên tệp, định dạng dung lượng) là hàm THUẦN, có test riêng.
- Storage qua `@/shared/lib/storage`, không gọi `localStorage` trực tiếp.

# BƯỚC 1: MÔ TẢ GIAO DIỆN (từ mockup)

Dùng token của DESIGN.md, KHÔNG sao chép số pixel trong ảnh.

## 1.1 Màn hình Kho template (`/templates`, trong `MainLayout`)

- Điều hướng: ba mục "Khởi tạo template" (/templates/new), "Thư viện bài học" (/library), "Kho template" (/templates, mục đang chọn ở màn hình này).
  Mục "Kho câu hỏi" KHÔNG tồn tại.
- PageHeader: tiêu đề serif "Kho template"; mô tả "Danh sách các template bài tập đã lưu. Nhấp vào một template để chọn hoặc mở trình soạn thảo.";
  bên phải từ trái sang phải: nút phụ "Import template" (icon `FiUpload`), nút phụ "Export template" (icon `FiDownload`), nút chính
  "Tạo template mới" (dấu cộng, liên kết thật tới `/templates/new`). Mobile: nút xuống hàng, nút chính trước.
- Thanh công cụ (thẻ trắng viền mảnh): trái là ô tìm kiếm có icon kính lúp, placeholder "Tìm theo tên template hoặc bài học…", `type="search"`,
  `aria-label="Tìm template"`, có nút xóa nhanh khi có chữ. Phải: nhãn "Trạng thái:" + ô chọn (Select của shared) với "Tất cả trạng thái", "Đã xuất bản", "Bản nháp";
  rồi chữ nhỏ "{n} template" (vùng `aria-live="polite"`). Mobile: xếp dọc.
- Danh sách `<ul>`; mỗi template là một thẻ trắng, viền mảnh, bo 12px, cách nhau 16px:
    - Dòng 1: huy hiệu trạng thái ("Đã xuất bản" xanh nhạt, "Bản nháp" xám) và tiêu đề đậm (serif, tối đa 2 dòng, cắt bớt) trong thẻ `<h2>` chứa MỘT
      liên kết tới `/templates/:id/edit`. Liên kết được kéo giãn phủ cả thẻ (kỹ thuật stretched link bằng Tailwind) để bấm đâu trên thẻ cũng mở trình soạn.
    - Dòng 2: mô tả (màu phụ, tối đa 2 dòng; không có mô tả thì ẩn).
    - Dòng 3 (chữ nhỏ, màu phụ): "{n} câu hỏi · {điểm} điểm · Cập nhật {thời điểm}", dấu "·" ẩn khỏi trình đọc màn hình.
      Điểm theo `exercises/lib/points` ("12.0"); thời điểm dùng hàm `formatUpdatedAt` dùng chung ("hôm nay, 20:28", "hôm qua", "dd/MM/yyyy").
    - Góc phải trên: icon bút trang trí (`aria-hidden`, KHÔNG là phần tử tương tác thứ hai, để tránh hai điểm Tab cùng đích).
    - Hover/focus-within: viền đổi sang `primary` (mockup thể hiện ở thẻ đầu tiên). Mọi thẻ cùng một kiểu.
- Thứ tự cố định: `updatedAt` giảm dần, hòa thì theo `title`.
- Trạng thái đặc biệt: kho trống -> Empty State "Kho template đang trống. Tạo template đầu tiên hoặc import từ tệp JSON." với nút "Tạo template mới" và
  "Import template" (khi đó thanh công cụ ẩn, nút "Export template" vô hiệu hóa); có template nhưng bộ lọc không khớp -> "Không tìm thấy template phù hợp." với nút "Xóa bộ lọc".
- Bộ lọc lưu trên URL (`?q=...&status=draft|published`) bằng `useSearchParams` với `replace`; giá trị `status` không hợp lệ thì bỏ qua; tìm kiếm trễ 200ms,
  không phân biệt hoa/thường và dấu tiếng Việt (đ = d), tìm trong tiêu đề và mô tả.

## 1.2 Modal "Import template bài học" (rộng vừa, căn giữa, có lớp nền mờ)

- Đầu modal: tiêu đề serif "Import template bài học" (`aria-labelledby`), nút đóng `FiX` ở góc phải (`aria-label="Đóng"`).
  Mô tả dưới tiêu đề (`aria-describedby`): "Tải lên tệp JSON chứa cấu trúc kiến thức và bộ câu hỏi để thêm vào Kho template."
- Vùng thả tệp (viền nét đứt, nền surface-container-low, bo 16px, căn giữa): icon đám mây tải lên trong ô tròn xanh nhạt; dòng đậm
  "Kéo thả tệp vào đây hoặc nhấn để chọn tệp"; dòng nhỏ "Hỗ trợ định dạng `.json` · Dung lượng tối đa 5 MB" (".json" dùng font mono);
  nút phụ "Chọn tệp từ máy" (icon thư mục mở, `FiFolder`). Trạng thái kéo tệp đang đè lên vùng: viền và nền chuyển sang `primary` nhạt.
  Toàn vùng bấm được để mở hộp chọn tệp; về bàn phím chỉ MỘT điểm Tab là nút "Chọn tệp từ máy".
- Sau khi chọn tệp, vùng thả được THAY BẰNG hàng tệp (thẻ viền mảnh, bo 12px): ô icon tệp; tên tệp đậm (cắt bớt phần giữa nếu dài);
  dòng phụ "{dung lượng} · {trạng thái}" với trạng thái "Đang đọc…" / "Sẵn sàng import" / "Tệp không hợp lệ" (màu `error`);
  nút thùng rác bên phải (`aria-label="Bỏ tệp đã chọn"`) để quay lại vùng thả tệp.
  (Chữ trong mockup là "Sẵn sàng nhập"; dùng "Sẵn sàng import" để thống nhất thuật ngữ, quyết định #6.)
- Dưới hàng tệp, CHỈ khi đã đọc xong: dòng tóm tắt "Tìm thấy {n} template: {a} mới, {b} trùng tên, {c} không hợp lệ" (bỏ các phần bằng 0);
  Alert cảnh báo/thông tin liên quan đến checkbox bên dưới (4.3); nếu {c} > 0 thì có phần thu gọn "Xem {c} mục không hợp lệ" liệt kê tiêu đề (hoặc "Mục #{vị trí}")
  và tối đa 3 lý do mỗi mục, đã là tiếng Việt.
- Checkbox (mặc định ĐÃ TICK, theo mockup): "Ghi đè nếu trùng tên template đã có trong kho".
- Chân modal (đường kẻ ngang phía trên, căn phải): nút phụ "Hủy", nút chính "Xác nhận import" (icon `FiUpload`). Nút chính vô hiệu cho tới khi có tệp
  hợp lệ với ít nhất 1 template hợp lệ. Mobile: hai nút xếp dọc, nút chính trước.

## 1.3 Modal "Export template" (cùng khung và kiểu dáng với modal Import; mockup chưa có, tự thiết kế theo token)

- Tiêu đề "Export template"; mô tả "Chọn các template cần xuất ra tệp JSON. Bản nháp tự động chưa lưu sẽ không được xuất."
- Hàng điều khiển: checkbox "Chọn tất cả" (trạng thái lưng chừng `indeterminate` khi chọn một phần) và chữ phụ "Đã chọn {k}/{n}".
- Danh sách có thể cuộn (chiều cao tối đa theo màn hình), mỗi hàng là một checkbox lớn: tiêu đề, huy hiệu trạng thái, "{n} câu hỏi · {điểm} điểm". Mặc định CHỌN TẤT CẢ.
- Chân modal: "Hủy" và "Export {k} template" (icon `FiDownload`, vô hiệu khi k = 0).

# BƯỚC 2: QUYẾT ĐỊNH ĐÃ CHỐT

(Người dùng sửa nếu muốn khác. Agent không tự đổi, cần đổi thì hỏi.)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | Màn hình Kho template | Có thật. Bỏ quyết định "`/templates` chuyển hướng về `/library`". Cập nhật `AGENTS.md` mục 3 |
| 2 | Khái niệm "trùng" | Hai template trùng khi tên giống nhau sau chuẩn hóa (NFC, bỏ khoảng trắng đầu cuối, gộp khoảng trắng liên tiếp, không phân biệt hoa/thường; dấu tiếng Việt vẫn phân biệt). KHÔNG xét id. Kho có nhiều template cùng tên: chọn cái cập nhật gần nhất làm đối tượng bị ghi đè |
| 3 | Ghi đè (đã tick) | Thay nội dung template cũ bằng nội dung trong tệp, GIỮ `id` và `createdAt` của template cũ (để tiến độ thực hành và liên kết không hỏng), `updatedAt` = thời điểm import |
| 4 | Không ghi đè (bỏ tick) | Thêm template trùng tên dưới dạng BẢN SAO: tên + " (bản sao)", nếu đã có thì " (bản sao 2)", "(bản sao 3)"… (cắt phần tên gốc để tổng không vượt 120 ký tự). Không mục nào bị bỏ qua |
| 5 | `id` trong tệp | KHÔNG tin cậy: template mới và bản sao luôn nhận `id` MỚI; chỉ ghi đè mới dùng lại id của template cũ. `createdAt` lấy từ tệp (nếu hợp lệ), `updatedAt` = thời điểm import |
| 6 | Thuật ngữ | Nhãn nút/tiêu đề dùng "Import"/"Export" theo mockup, ở MỌI nơi (kể cả nút trên Thư viện: đổi "Nhập template/Xuất template" cũ). Cập nhật bảng thuật ngữ trong `DESIGN.md` và test cũ |
| 7 | Tên trùng ngay trong tệp | Mục xuất hiện sau bị coi là không hợp lệ: "Trùng tên với một template khác trong cùng tệp" |
| 8 | Trạng thái khi import | Giữ nguyên `status` trong tệp. Quy tắc hợp lệ như màn hình soạn (xuất bản cần ít nhất 1 câu hỏi, bản nháp cho phép 0 câu) do `templateSchema` đảm đương |
| 9 | Giới hạn | Tệp tối đa 5 MB (hằng `MAX_IMPORT_BYTES = 5 * 1024 * 1024`), tối đa 200 template mỗi tệp. Nếu `templateSchema` chưa có giới hạn độ dài, bổ sung mức trần hợp lý (tối đa 500 câu hỏi mỗi template, `knowledge` tối đa 500.000 ký tự) để chống tệp độc hại; kiểm tra các giới hạn này không làm hỏng dữ liệu hiện có |
| 10 | Tên tệp export | Một template: `{slug-tiêu-đề}.json`; nhiều template: `hoc-lieu-templates-YYYYMMDD.json` (ngày theo giờ địa phương) |
| 11 | Nội dung export | Chỉ các template đã lưu trong store (kể cả `draft`); KHÔNG xuất bản nháp tự động và tiến độ thực hành |
| 12 | Mặc định ghi đè đã tick | Theo mockup. Vì ghi đè không hoàn tác được, bắt buộc hiển thị rõ số lượng và tên các template sẽ bị ghi đè (4.3) |
| 13 | Nhận dạng tệp | Theo đuôi `.json` (không tin `file.type` vì một số hệ điều hành để trống) |
| 14 | Dữ liệu mẫu trong mockup | Không dùng tiền tố "Template: " và dòng tiêu đề thứ hai; hiển thị "{n} câu hỏi" thay "{n} dạng bài" (xem giải thích ở đầu prompt) |

# BƯỚC 3: ĐỊNH DẠNG TỆP VÀ HÀM THUẦN (`templates/services/` và `shared/lib/`)

## 3.1 Định dạng tệp (giữ như bản đã dùng nếu có)

```json
{
    "format": "hoc-lieu-templates",
    "schemaVersion": 2,
    "exportedAt": "<ISO>",
    "templates": [
        /* Template đầy đủ: id, title, description, level, status, knowledge, questions, createdAt, updatedAt */
    ]
}
```

Hằng `EXPORT_FORMAT` và `EXPORT_SCHEMA_VERSION = 2` trong `templates/constants.ts`. Nội dung ghi định dạng 2 khoảng trắng.

## 3.2 Hàm thuần

- `checkImportFile(file: { name: string; size: number }): { ok: true } | { ok: false; message: string }`:
  đuôi không phải `.json` -> "Chỉ hỗ trợ tệp .json."; `size === 0` -> "Tệp trống."; `size > MAX_IMPORT_BYTES` -> "Tệp vượt quá 5 MB.".
  Gọi TRƯỚC khi đọc nội dung.
- `parseImportText(text)`: như bản đã có, trả kết quả phân biệt:
    - Lỗi cấp tệp (chặn toàn bộ): "Tệp không phải JSON hợp lệ."; sai `format` -> "Tệp không phải tệp export của Học Liệu Studio.";
      thiếu/không phải mảng `templates`; `schemaVersion` lớn hơn hiện hành -> "Tệp được tạo bởi phiên bản mới hơn của ứng dụng. Hãy cập nhật ứng dụng.";
      quá 200 template -> "Tệp chứa quá nhiều template (tối đa 200).". Bỏ BOM đầu tệp trước khi `JSON.parse`.
    - `schemaVersion` cũ hơn: migrate từng bậc (v1 -> v2: điền `description = ''`, `status = 'published'`, bỏ trống `level`).
    - Từng template kiểm tra RIÊNG bằng `templateSchema` (`abortEarly: false`, `stripUnknown: true`): `valid: Template[]` (đã làm sạch) và
      `invalid: { index, title?, errors: string[] }[]` (tối đa 3 lỗi/mục, tiếng Việt); trùng tên trong tệp theo quyết định #7.
    - Phần tử không phải đối tượng (null, số, mảng) -> mục không hợp lệ, KHÔNG ném lỗi. Khóa nguy hiểm (`__proto__`, `constructor`, `prototype`) không bao giờ được chép vào đối tượng đích.
- `findTitleConflicts(existing, incoming)`: trả với mỗi template tới có trùng không và trùng với id nào (quyết định #2).
- `planImport(existing, incoming, { overwrite }, { now, createId })` -> `{ templates: Template[] (danh sách đầy đủ sau import), created, overwritten, copied }`
  theo quyết định #3, #4, #5, #8. Nhận `now` và `createId` từ ngoài để test được. KHÔNG đổi mảng đầu vào.
- `makeCopyTitle(title, takenTitles)`: tạo tên bản sao duy nhất, tôn trọng giới hạn 120 ký tự.
- `buildExportPayload(templates, now)` -> đối tượng như 3.1.
- `buildExportFilename(selected, now)` theo quyết định #10 và `slugify(text)` (trong `shared/lib`): NFD, bỏ dấu, đ -> d, chữ thường,
  mọi ký tự không phải chữ/số -> "-", gộp và cắt "-" ở hai đầu, tối đa 60 ký tự, rỗng thì "template".
- `formatFileSize(bytes)` (trong `shared/lib`): dưới 1024 -> "{n} B"; dưới 1 MiB -> "{n} KB" (làm tròn lên số nguyên gần nhất); từ đó -> "{x.x} MB" (một chữ số thập phân). 1 KB = 1024 B.
- `shared/lib/file.ts`: `downloadJson(filename, data)` (Blob + `URL.createObjectURL` + thẻ `<a>` tạm + `URL.revokeObjectURL`, gỡ thẻ sau khi bấm) và
  `readFileAsText(file)` (từ chối với lỗi có kiểu rõ ràng khi đọc thất bại).

## 3.3 Hành động store

`useTemplateStore.importTemplates(plan)` (hoặc tương đương) nguyên tử: ghi MỘT lần, trả `{ ok: true } | { ok: false; reason: 'storage-full' | 'unknown' }`.
Nếu ghi storage thất bại: KHÔNG để state ở trạng thái nửa vời (khôi phục state trước đó) và trả lỗi. Nếu cơ chế persist hiện tại không cho khôi phục an toàn,
ghi rõ giới hạn trong báo cáo thay vì giấu đi. Có test cho cả hai nhánh.

# BƯỚC 4: HÀNH VI

## 4.1 Máy trạng thái của modal Import

`idle` -> (chọn/thả tệp) -> `checking` (đồng bộ, dùng `checkImportFile`) -> `reading` -> `ready` | `error` -> (Xác nhận) -> `importing` -> `done` (đóng modal).

- Đổi tệp hoặc bấm thùng rác khi đang `reading`: bỏ kết quả của lần đọc cũ (dùng số thứ tự yêu cầu/cờ hủy), KHÔNG để kết quả cũ ghi đè trạng thái mới.
- Chọn/thả nhiều tệp: lấy tệp ĐẦU TIÊN và hiện thông báo nhẹ "Mỗi lần chỉ import một tệp. Đã chọn tệp đầu tiên.". Thả thứ không phải tệp: bỏ qua.
- Sau khi chọn tệp, đặt lại giá trị của `<input type="file">` để có thể chọn lại đúng tệp đó.
- Chặn hành vi mặc định `dragover`/`drop` trên toàn modal để thả tệp trượt khỏi vùng không làm trình duyệt mở tệp. Dùng bộ đếm/kiểm tra `relatedTarget` để
  trạng thái "đang kéo" không nhấp nháy khi con trỏ đi qua phần tử con.
- Lỗi ở `checking`/`reading`/phân tích: hàng tệp ở trạng thái "Tệp không hợp lệ" kèm Alert lỗi (`role="alert"`) có thông báo tiếng Việt tương ứng; nút "Xác nhận import" vô hiệu.
- `ready` nhưng không có template hợp lệ: Alert lỗi "Không có template hợp lệ để import." và nút chính vô hiệu.
- Đóng modal (Esc, nút X, "Hủy", bấm nền) ở bất kỳ trạng thái nào: đặt lại toàn bộ trạng thái, trả focus về nút "Import template". Đang `importing` thì không cho đóng.

## 4.2 Xác nhận import

- Tính `planImport` bằng dữ liệu kho TẠI THỜI ĐIỂM bấm (không dùng bản đã cũ lúc chọn tệp, vì kho có thể đổi). Gọi `importTemplates`.
- Thành công: đóng modal, Toast "Đã import {k} template" (nếu có: "({m} ghi đè, {c} bản sao)"); danh sách cập nhật ngay; focus về nút "Import template"
  (hoặc tiêu đề danh sách nếu nút đã biến mất).
- Lỗi lưu trữ: giữ modal mở, Alert lỗi "Không đủ dung lượng lưu trữ của trình duyệt. Hãy export các template cần giữ, giải phóng dung lượng rồi thử lại.";
  lỗi khác: "Không thể import. Vui lòng thử lại." Không thay đổi kho.
- Nút chính có `aria-busy` và chữ "Đang import…" khi `importing`.

## 4.3 Checkbox ghi đè và các cảnh báo

- Còn `b` > 0 và checkbox ĐÃ TICK: Alert cảnh báo "{b} template trùng tên sẽ bị ghi đè bằng nội dung trong tệp. Thao tác này không thể hoàn tác." kèm tên tối đa 5 template, thừa thì "và {x} template khác".
- `b` > 0 và checkbox BỎ TICK: Alert thông tin "{b} template trùng tên sẽ được thêm dưới dạng bản sao."
- `b` = 0: không hiện Alert; checkbox vẫn hiện (như mockup).
- Khi bật/tắt checkbox, cập nhật Alert và các con số ngay lập tức (tính bằng `useMemo` từ kết quả phân tích, không đọc lại tệp).

## 4.4 Modal Export

- Chọn/bỏ chọn từng hàng và "Chọn tất cả" (lưng chừng khi chọn một phần). Đọc danh sách từ store tại thời điểm mở modal.
- "Export {k} template": `buildExportPayload` -> `downloadJson(filename, payload)` -> đóng modal -> Toast "Đã export {k} template" -> focus về nút "Export template".
- Kho trống: nút "Export template" vô hiệu hóa (kèm `title`/`aria-describedby` giải thích "Chưa có template để export").
- Lỗi khi tạo/tải tệp (ngoại lệ): hiển thị Alert lỗi trong modal, không đóng modal.

## 4.5 `ImportExportBar`

Props: `className?`. Hiển thị hai nút "Import template" và "Export template" cùng nhau, giữ trạng thái mở của hai modal, trả focus đúng nút.
Thứ tự và kiểu nút theo 1.1. Dùng ở PageHeader của Kho template và của Thư viện (thay đoạn mã dialog riêng đang có ở `LibraryPage`).

# BƯỚC 5: CẤU TRÚC FILE (đối chiếu với cấu trúc đang có)

```
src/features/templates/
├── index.ts                         # xuất thêm: TemplateListPage, ImportExportBar (và những gì library đang dùng)
├── constants.ts                     # EXPORT_FORMAT, EXPORT_SCHEMA_VERSION, MAX_IMPORT_BYTES, MAX_IMPORT_TEMPLATES
├── services/
│   ├── checkImportFile.ts, parseImportText.ts, findTitleConflicts.ts, planImport.ts,
│   ├── makeCopyTitle.ts, buildExportPayload.ts, buildExportFilename.ts   (+ test cạnh từng file)
├── hooks/
│   ├── useImportTemplatesFlow.ts    # máy trạng thái của modal Import
│   ├── useExportSelection.ts
│   └── useTemplateListFilter.ts     # q, status, URL, debounce
├── lib/filterTemplates.ts, toTemplateListItem.ts   # lọc + đếm câu/điểm (hàm thuần)
├── components/
│   ├── ImportExportBar.tsx
│   ├── ImportTemplatesDialog.tsx, ImportDropzone.tsx, ImportFileRow.tsx, ImportSummary.tsx
│   ├── ExportTemplatesDialog.tsx
│   ├── TemplateListToolbar.tsx, TemplateList.tsx, TemplateListCard.tsx, TemplateListEmptyState.tsx
└── pages/TemplateListPage.tsx
src/shared/lib/{file.ts, slugify.ts, formatFileSize.ts, formatUpdatedAt.ts, normalizeForSearch.ts}   (di chuyển nếu đang nằm ở feature khác)
```

Thay đổi ngoài `templates` (có test kèm theo):

- `app/router`: route `/templates` nạp lười `TemplateListPage`, `handle.title = 'Kho template'`, `handle.nav` ({ label: 'Kho template', order: 3 }). Bỏ chuyển hướng cũ.
  Mục điều hướng "Kho câu hỏi" (nếu có) bị gỡ.
- `library`: `LibraryPage` dùng `ImportExportBar`, đổi nhãn nút, xóa mã dialog trùng lặp, cập nhật test.
- `DESIGN.md`: bảng thuật ngữ (Import/Export); `AGENTS.md`: mục 3 (route `/templates`) và mục 8 (quy tắc import/export: trùng theo tên, id mới).
  Component chung còn thiếu (Modal, Alert, Checkbox có `indeterminate`, Select, Toast, Empty State, Collapsible, ButtonLink, PageHeader) tạo ở
  `shared/components/ui|form` theo skill `setup-style-and-shared-components`, có test; liệt kê trong báo cáo.

# BƯỚC 6: TRUY CẬP VÀ HIỆU NĂNG

- Mọi thao tác dùng được bằng bàn phím. Modal dùng `Modal` dùng chung (đóng bằng Esc, giữ focus trong modal, trả focus về nút gọi, khóa cuộn nền).
- Hàng tệp, tóm tắt và lỗi nằm trong vùng `aria-live="polite"` (lỗi dùng `role="alert"`); chuyển sang `ready` KHÔNG cướp focus.
- Checkbox "Chọn tất cả" có `aria-checked="mixed"` khi lưng chừng. Mỗi hàng của danh sách export có nhãn gắn bằng `htmlFor`.
- Trạng thái lỗi/thành công luôn có icon và chữ, không chỉ dựa vào màu. Vùng chạm tối thiểu 40px trên mobile.
- Đọc và phân tích tệp 5 MB không được làm đơ giao diện: đọc bất đồng bộ; phân tích có thể mất vài trăm ms là chấp nhận được, nhưng hiển thị "Đang đọc…" trước.
  Không xử lý đồng bộ lặp lại khi gõ vào ô tìm kiếm (dùng giá trị đã debounce, `useMemo`).

# BƯỚC 7: CÁC ĐỢT LÀM VIỆC

| Đợt                              | Nội dung                                                                                                                                | Kết thúc khi                                         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 1. Dịch vụ thuần                 | Bước 3 (di chuyển hàm sang `shared/lib`, hàm thuần, `downloadJson`/`readFileAsText`, hành động store, hằng số), sửa/gộp mã cũ nếu đã có | Test hàm thuần và store qua; build qua               |
| 2. Hai modal + `ImportExportBar` | Bước 1.2, 1.3, 4.1–4.5; dùng trong Thư viện, thay mã dialog cũ, đổi nhãn                                                                | Xuất rồi import lại được ngay trên màn hình Thư viện |
| 3. Kho template                  | Bước 1.1, route `/templates`, nav, lọc theo URL, tích hợp `ImportExportBar`, cập nhật `DESIGN.md` và `AGENTS.md`                        | Toàn bộ kiểm chứng ở Bước 9 qua                      |

Làm tuần tự. Mỗi đợt chạy kiểm chứng (Bước 9) trước khi sang đợt sau.

# BƯỚC 8: TEST (BẮT BUỘC, theo skill create-component và create-hook)

Vitest + React Testing Library + user-event. Không snapshot, không kiểm tra tên class Tailwind. Tên test mô tả hành vi bằng tiếng Việt.
Tìm phần tử bằng role/label. Trang render bằng `createMemoryRouter` qua `renderWithProviders`; reset mọi store trước mỗi test.

1. Hàm thuần:
    - `checkImportFile`: đuôi `.json` hoa/thường, đuôi khác, tên không đuôi, 0 byte, đúng 5 MB (qua), 5 MB + 1 byte (lỗi).
    - `parseImportText`: không phải JSON, có BOM, sai `format`, `templates` không phải mảng, phiên bản mới hơn, quá 200 mục, phiên bản cũ được migrate, một mục hỏng
      không làm hỏng mục khác, phần tử `null`/số/mảng, trường lạ bị loại, `__proto__` không làm nhiễm prototype (kiểm tra `({}).polluted === undefined`), trùng tên trong tệp,
      thông báo lỗi tiếng Việt, tối đa 3 lỗi mỗi mục.
    - `findTitleConflicts` và `planImport`: mới; ghi đè giữ `id`/`createdAt` cũ và `updatedAt` = now; bản sao có id mới, tên " (bản sao)", " (bản sao 2)";
      chuẩn hóa tên (hoa/thường, khoảng trắng, NFC so với NFD tổ hợp), kho có nhiều tên trùng thì ghi đè cái mới nhất; `id` trong tệp trùng một id khác trong kho
      KHÔNG gây ghi đè; không đổi mảng đầu vào; trạng thái `status` giữ nguyên.
    - `makeCopyTitle` (cắt tên gốc để tổng ≤ 120), `buildExportPayload`, `buildExportFilename`, `slugify` (dấu, "đ", ký tự đặc biệt, rỗng, độ dài),
      `formatFileSize` (0, 1023, 1024, 42 \* 1024, 1.5 MB), `formatUpdatedAt` (dựng ngày bằng thành phần địa phương để không phụ thuộc múi giờ).
    - Vòng lặp: `buildExportPayload` -> `JSON.stringify` -> `parseImportText` -> `planImport` ra dữ liệu tương đương (khác `id`).
2. Store `importTemplates`: ghi một lần, lỗi `storage-full` khôi phục state cũ, dữ liệu persist đọc lại đúng.
3. `useImportTemplatesFlow` (`vi.useFakeTimers()` khi cần): các chuyển trạng thái; bỏ kết quả của lần đọc cũ khi đổi tệp giữa chừng; đặt lại khi đóng.
4. `ImportTemplatesDialog`: bố cục ban đầu (tiêu đề, mô tả, vùng thả, nút "Chọn tệp từ máy", checkbox ĐÃ TICK, nút "Xác nhận import" vô hiệu);
   chọn tệp hợp lệ (bằng `userEvent.upload`) hiển thị tên, dung lượng, "Sẵn sàng import", tóm tắt; thả tệp bằng `fireEvent.drop` có `dataTransfer.files`;
   thả nhiều tệp lấy tệp đầu và có thông báo; tệp sai đuôi/quá lớn/trống/JSON hỏng/sai `format` hiện đúng thông báo, nút chính vô hiệu;
   tệp có mục lỗi hiển thị phần "Xem {c} mục không hợp lệ"; có trùng tên: Alert đổi theo checkbox (ghi đè kèm danh sách tên, bản sao); thùng rác quay về vùng thả và đưa focus về đó;
   xác nhận ghi đúng vào store theo hai chế độ và hiển thị Toast; lỗi lưu trữ giữ modal mở và không đổi kho; Esc/Hủy đặt lại trạng thái và trả focus;
   không đóng được khi đang import.
   jsdom thiếu một số API (`URL.createObjectURL`, `File.prototype.text` ở vài phiên bản, `DataTransfer`): mock/polyfill tối thiểu trong `src/test/setup.ts` và ghi chú lý do.
5. `ExportTemplatesDialog`: mặc định chọn tất cả; bỏ chọn một phần -> "Chọn tất cả" lưng chừng (`aria-checked="mixed"`); k = 0 vô hiệu nút; xuất gọi `downloadJson`
   (mock) với tên tệp và nội dung đúng (một template -> slug, nhiều -> theo ngày); đóng modal, Toast, trả focus; lỗi ngoại lệ hiện Alert.
6. `ImportExportBar`: hai nút đúng nhãn, Export vô hiệu khi kho trống, mỗi modal mở/đóng và trả focus đúng nút.
7. `TemplateListPage`: danh sách theo `updatedAt` giảm dần; thẻ là một liên kết tới `/templates/:id/edit` với `aria-label`/tên truy cập đúng và KHÔNG có điểm Tab thứ hai
   cùng đích; "{n} câu hỏi · {điểm} điểm" đúng (điểm không sai số); tìm kiếm (bỏ dấu, tìm trong mô tả) và lọc trạng thái, cập nhật "{n} template" và URL;
   giá trị `status` sai bị bỏ qua; kho trống; không khớp bộ lọc + "Xóa bộ lọc"; "Tạo template mới" điều hướng `/templates/new`; mục "Kho template" có `aria-current`.
8. Tích hợp: import một tệp ở Kho template làm danh sách hiện thêm template mới ngay; mở Thư viện thấy bài vừa import (bản xuất bản có nút "Thực hành"); xuất rồi import lại với
   "ghi đè" không tăng số lượng, với bỏ tick thì tăng đúng số bản sao.
9. Thư viện: nhãn nút "Import template"/"Export template"; các test cũ đã được cập nhật.
   Hành vi không test được trong jsdom (kéo thả thật, hộp chọn tệp của hệ điều hành, tải xuống thật): ghi rõ trong báo cáo và nêu cách kiểm tra thủ công, không bỏ qua im lặng.

# BƯỚC 9: KIỂM CHỨNG SAU MỖI ĐỢT

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build` (dùng lệnh của trình quản lý gói đang dùng).
2. Quét (kết quả phải rỗng, trừ file test): `<Route[ >/]|<Routes|createRoutesFromElements`, `#hex` và `[Npx]` tùy ý trong `.tsx`, `any` mới,
   `localStorage` gọi trực tiếp, `dangerouslySetInnerHTML`, `Object.assign(` hoặc spread trên dữ liệu thô trong `services/`, chuỗi "Nhập template"/"Xuất template" còn sót.
3. Phụ thuộc: `templates` không import `library`; `library` chỉ import `templates` qua `index.ts`; `shared` không import `features`/`app`;
   không còn bản trùng lặp `parseImportText`/`planImport`/dialog ở nơi khác.
4. Hướng dẫn người dùng kiểm tra bằng mắt: so với mockup (tiêu đề, ba nút, thanh công cụ, thẻ, modal ở cả hai trạng thái "chưa chọn tệp" và "đã chọn tệp"),
   export ra tệp rồi mở bằng trình soạn văn bản, sửa tay tệp để thử các lỗi, thả tệp từ ngoài trình duyệt, import tệp gần 5 MB, thu nhỏ về mobile,
   đổi sáng/tối, thao tác chỉ bằng bàn phím.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI MỖI ĐỢT

1. Đợt đã hoàn thành và những gì còn lại.
2. File đã tạo/sửa/di chuyển, và nội dung đã cập nhật trong `AGENTS.md`, `DESIGN.md`.
3. Mã cũ đã được sửa hoặc xóa (từ prompt Thư viện) và component chung tạo thêm.
4. Kết quả từng lệnh kiểm chứng.
5. Điểm khác mockup hoặc khác bảng ở Bước 2 (nếu có), kèm lý do. Nêu rõ chỗ mockup Export không có nên đã tự thiết kế.
6. Rủi ro và điều chưa chắc (dung lượng lưu trữ, ghi đè không hoàn tác, hành vi jsdom).
7. Việc tiếp theo đề xuất.
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
