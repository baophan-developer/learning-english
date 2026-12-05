# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: xây dựng màn hình "Khởi tạo / Chỉnh sửa template bài tập" và phần lõi
`features/exercises` mà màn hình này cần (7 dạng câu hỏi). Làm theo đợt, mỗi đợt kết thúc bằng kiểm chứng.

# PHẠM VI

LÀM:

- Màn hình `/templates/new` và `/templates/:id/edit` (feature `templates`).
- Lõi `exercises`: kiểu dữ liệu, registry, 7 dạng câu hỏi (Editor, Player, schema, grade, summarize).
- Store template, lưu nháp tự động, lưu template, xem trước.
  KHÔNG LÀM (sẽ có prompt riêng, chỉ chuẩn bị điểm nối: store, schema, public API):
- Màn hình thực hành, thư viện bài học, danh sách template, import/export JSON.
  Mặc định: làm Đợt 1 và Đợt 2 (xem Bước 6) rồi DỪNG và báo cáo. Làm tiếp khi người dùng yêu cầu.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2, 4, 5, 6, 7, 8), `DESIGN.md`, các skill trong `.agents/skills/`
   (`create-component`, `create-hook`, `setup-style-and-shared-components`). Áp dụng quy trình test của chúng.
2. Ảnh mockup `design/mockups/template-editor.png` (nếu xem được ảnh). Nếu không xem được, dùng Bước 1.
   Các đường nét đứt màu tím, nhãn "Khởi tạo Template Bài Tập" ở góc trên và nút thích/không thích
   là chú thích của công cụ thiết kế, BỎ QUA.
3. Code hiện có: `src/app/` (layout, router), `src/shared/` (ui, form, rich-text, lib, hooks, access),
   `src/features/`, `src/test/`, `package.json`. Cái gì có rồi thì DÙNG LẠI, không làm lại, không ghi đè.
   Nếu thiếu `DESIGN.md`, chưa có token style hoặc chưa có layout chung: DỪNG và báo người dùng
   cần chạy các skill/prompt tương ứng trước.

# QUY TẮC BẤT BIẾN

- Chỉ dùng thư viện trong `AGENTS.md`. Không thêm thư viện mới (kể cả thư viện kéo thả, nén ảnh, nhận diện ngôn ngữ,
  deep-equal, DOMPurify...). Cần gì thì viết hàm thuần.
- Form: React Hook Form + Yup + `yupResolver`. Thông báo lỗi tiếng Việt, mẫu "Vui lòng nhập {tên trường}".
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, class CSS riêng, màu/kích thước tùy ý.
  Icon chỉ từ React Icons. Không `any`. Route lấy từ `ROUTES`. Id sinh bằng `@/shared/lib/id`.
- Phụ thuộc: app -> features -> shared. `exercises` KHÔNG import từ `templates`, `practice`, `library`.
  `templates` chỉ import `exercises` qua `features/exercises/index.ts`.
  `templates` và `practice` hiển thị câu hỏi qua `registry`, KHÔNG viết `if/switch` theo `question.type`.
- Logic dữ liệu (chấm điểm, đếm từ, tính tổng điểm, chuẩn hóa chuỗi, tóm tắt câu hỏi) là hàm THUẦN, có test riêng.
- Lưu trữ qua `@/shared/lib/storage`, không gọi `localStorage` trực tiếp.
- Chuỗi tiếng Việt: Unicode có thể ở dạng tổ hợp/phân rã. Mọi so sánh chuỗi đáp án phải `normalize('NFC')`.

# BƯỚC 1: MÔ TẢ GIAO DIỆN (từ mockup)

Màn hình nằm trong `MainLayout` đã có (Header + Footer chung). Phần dưới đây chỉ là NỘI DUNG của trang.
Dùng token của DESIGN.md, KHÔNG sao chép số pixel trong ảnh.

## 1.1 Tiêu đề trang (component PageHeader của shared)

- Tiêu đề serif lớn "Khởi tạo template bài tập" (chế độ sửa: "Chỉnh sửa template bài tập").
- Mô tả: "Biên soạn kiến thức nền tảng bên trái và thiết lập các dạng bài tập tương ứng bên phải."
- Bên phải: nút phụ "Xem trước" (icon con mắt) và nút chính "Lưu template" (icon lưu).

## 1.2 Bố cục

Hai cột bằng nhau, khoảng cách 24px, căn trên (`items-start`, mỗi cột cao theo nội dung của nó).
Dưới 1024px xếp dọc một cột: Kiến thức bài học ở trên, Tạo bài tập ở dưới.

## 1.3 Cột trái: thẻ "Kiến thức bài học"

- Thanh đầu thẻ (viền dưới mảnh): icon + "Kiến thức bài học"; bên phải là trạng thái bản nháp, ví dụ "Đã lưu nháp · 20:28".
- Ô nhập "Tên bài học / Chủ đề" (ví dụ giá trị: "Unit 4: Thì Hiện Tại Hoàn Thành (Present Perfect)").
- Trình soạn rich text (dùng `RichTextEditor` của shared) với thanh công cụ rút gọn gồm 7 nút:
  Đậm, Nghiêng, Gạch chân, Danh sách chấm, Danh sách số, Trích dẫn, và nút Hoàn tác nằm sát lề phải.
  Vùng soạn cao tối thiểu khoảng 280px. Nội dung mẫu có chữ đậm, chữ nghiêng, danh sách, và mã nội dòng
  (ví dụ "S + have / has + V3/ed" hiển thị như thẻ nhỏ nền xanh nhạt, font mono).
- Thanh trạng thái cuối trình soạn: trái "{n} từ · {ngôn ngữ}" (ví dụ "86 từ · Tiếng Việt & Tiếng Anh"),
  phải nhãn tĩnh "Văn bản chuẩn".

## 1.3 bis Cột phải, khối 1: thẻ "Tạo bài tập"

- Thanh đầu: icon + "Tạo bài tập"; bên phải là huy hiệu dạng viên thuốc nền xanh nhạt "{n} dạng bài tập".
- Bộ chọn dạng bài: lưới 3 cột. Mỗi ô là nút có icon + tên. Ô đang chọn: nền `primary`, chữ trắng.
  Ô thường: nền trắng, viền mảnh, hover đổi nền nhẹ.
- Thẻ soạn câu hỏi (nền surface-container-low, viền mảnh, bo 12px):
    - Dòng đầu: tên dạng đang chọn (đậm) và gợi ý ngắn căn phải, nhỏ, màu phụ (ví dụ "Đánh dấu các phương án đúng").
    - Trường "Đề bài" (nhãn nhỏ phía trên, ô nhập bên dưới).
    - Khối "Các lựa chọn đáp án": mỗi dòng gồm nút tròn đánh dấu đúng (đã chọn: nền `primary`, dấu tích trắng)
      và ô nhập nội dung phương án.
- Dưới thẻ soạn, ngăn bằng một đường kẻ ngang, vẫn trong thẻ "Tạo bài tập":
  trái "Điểm mặc định: **2.0**"; phải nút "+ Thêm vào template".

## 1.3 ter Cột phải, khối 2: danh sách câu hỏi (không nằm trong thẻ, chỉ có tiêu đề)

- Dòng tiêu đề: "Danh sách câu hỏi trong template" (đậm); bên phải "3 câu hỏi · Tổng 6.0 điểm".
- Mỗi câu là một thẻ trắng bo 12px, viền mảnh, xếp dọc:
  dòng 1: huy hiệu tên dạng + "2.0 điểm" (chữ nhỏ, màu phụ); dòng 2: nội dung đề bài;
  bên phải: nút thùng rác (xóa).
- Huy hiệu của câu đầu tiên màu xanh nhạt, các câu còn lại màu xám. Hiểu là: câu đang được nạp vào thẻ soạn để sửa
  có huy hiệu xanh, còn lại xám.
- Với dạng điền chỗ trống, phần xem trước đổi `___` thành `[___]`.

# BƯỚC 2: QUYẾT ĐỊNH ĐÃ CHỐT VÀ KHÁC BIỆT SO VỚI MOCKUP

(Người dùng sửa nếu muốn khác. Agent không tự đổi, nếu thấy cần đổi thì hỏi.)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | Mockup có 6 dạng | LÀM 7 dạng. Thêm "Trắc nghiệm một đáp án" ở vị trí thứ 2. Huy hiệu hiển thị "7 dạng bài tập" (lấy từ `registry`, không gõ cứng) |
| 2 | "Dịch Việt - Anh" so với yêu cầu "Anh - Việt" | Một dạng `translation`, nhãn ô chọn "Dịch thuật". Trong thẻ soạn có chọn chiều dịch "Việt → Anh" (mặc định) / "Anh → Việt". Huy hiệu ở danh sách hiện "Dịch Việt - Anh" hoặc "Dịch Anh - Việt" theo chiều |
| 3 | Nhãn "Tự luận ngắn" | Dùng đúng nhãn của mockup (kiểu dữ liệu vẫn là `essay`) |
| 4 | Mockup không có gợi ý | THÊM mục thu gọn "Gợi ý và giải thích (tùy chọn)" trong thẻ soạn: thêm "Gợi ý từ vựng" / "Gợi ý ngữ pháp" (tối đa 5), và ô "Giải thích" |
| 5 | Mockup không có sửa câu đã thêm | Bấm vào một câu trong danh sách để nạp vào thẻ soạn. Lúc đó nút đổi thành "Cập nhật câu hỏi", có thêm nút "Hủy sửa" |
| 6 | Mockup chỉ có nút xóa | THÊM nút lên/xuống để đổi thứ tự (hiện khi hover/focus, luôn hiện trên thiết bị cảm ứng). Không dùng kéo thả. Xóa câu cần xác nhận bằng Confirm Dialog |
| 7 | Mockup không có thêm/xóa lựa chọn | THÊM nút "Thêm lựa chọn" và nút xóa từng dòng. Giới hạn 2 đến 8 lựa chọn |
| 8 | Nút "Thêm vào template" màu xanh nhạt giống trạng thái vô hiệu | Khi form hợp lệ: nút primary đậm. Khi chưa hợp lệ hoặc đang trống: dùng kiểu vô hiệu hóa của design system |
| 9 | "Điểm mặc định: 2.0" | Là điểm của câu đang soạn, khởi tạo bằng hằng `DEFAULT_POINTS = 2` trong `exercises/constants.ts`. Hiển thị dạng "Điểm mặc định: 2.0", phần số là ô NumberStepper gọn (bước 0.5, tối thiểu 0.5, tối đa 100) chỉnh được. Sau khi thêm câu, ô quay về mặc định. Khi đang sửa câu có sẵn, nhãn đổi thành "Điểm câu này:" |
| 10 | Định dạng số điểm | Theo mockup: dấu chấm, 1 chữ số thập phân ("2.0", "6.0 điểm"). KHÔNG dùng dấu phẩy kiểu vi-VN. Tính tổng bằng số nguyên (đơn vị 0.1) để tránh sai số dấu phẩy động |
| 11 | Ô đánh dấu đúng của dạng nhiều đáp án | Mockup dùng ô tròn. Để phân biệt với dạng một đáp án: nhiều đáp án = ô vuông bo góc; một đáp án = ô tròn (radio) |
| 12 | Nhãn tĩnh "Văn bản chuẩn" | Chưa rõ ý nghĩa trong mockup. Hiển thị nhãn tĩnh, không bấm được, lấy chuỗi từ `constants` |
| 13 | Mục "Kho câu hỏi" trên thanh điều hướng | Không làm |
| 14 | Mô tả template (`description`) | Không có trong UI. Giữ trường tùy chọn trong kiểu dữ liệu, không hiển thị ở màn hình này |

# BƯỚC 3: MÔ HÌNH DỮ LIỆU VÀ HỢP ĐỒNG REGISTRY

Đặt trong `features/exercises/types.ts` và `registry.ts`. Đây là đề xuất, nếu đã có thì đối chiếu và báo khác biệt.

## 3.1 Kiểu dữ liệu

- `QuestionBase`: `{ id, type, prompt, points, hints: Hint[], explanation?: string }`
- `Hint`: `{ id, kind: 'vocabulary' | 'grammar', content }`
- `Question` là union theo `type`:
  | type | Dữ liệu riêng |
  |---|---|
  | multiple-choice | `options: { id, text, correct }[]` |
  | single-choice | `options: { id, text }[]`, `correctOptionId` |
  | matching | `pairs: { id, left, right }[]` |
  | fill-blank | `prompt` chứa các dấu `___`; `blanks: { id, answers: string[] }[]` theo thứ tự xuất hiện |
  | word-order | `sentence` (câu đúng), `distractors: string[]` (từ gây nhiễu, tùy chọn) |
  | essay | `sampleAnswer` |
  | translation | `direction: 'vi-en' | 'en-vi'`, `references: string[]` (bản dịch mẫu); `prompt` là câu gốc |
- `Template` (ở `templates/types.ts`): `{ id, title, description?, knowledge (HTML), questions: Question[], createdAt, updatedAt }`.

## 3.2 Hợp đồng `registry`

Mỗi dạng đăng ký một `QuestionTypeDefinition`:

- `type`, `label`, `icon`, `builderHint` (gợi ý bên phải thẻ soạn), `promptLabel` (nhãn của trường đề bài:
  "Đề bài", "Câu có chỗ trống", "Câu cần dịch"...).
- `createEmpty(points)`: trả dữ liệu khởi tạo hợp lệ về mặt kiểu cho thẻ soạn.
- `schema`: Yup schema của dạng đó.
- `Editor`: component các trường riêng của dạng, dùng `useFormContext` của thẻ soạn (KHÔNG tự tạo form).
- `Player`: giao diện làm bài, props `{ question, value, onChange, disabled, result? }`.
- `grade(question, answer)`: hàm thuần, trả `{ status: 'correct' | 'incorrect' | 'partial' | 'self-check', score, maxScore, correctAnswer }`.
- `summarize(question)`: chuỗi một dòng cho danh sách (dùng bởi `QuestionListItem`).
  `registry.ts` xuất: `getDefinition(type)`, danh sách `questionTypeList` theo thứ tự hiển thị, và schema tổng của câu hỏi
  (chọn schema theo `type`, dùng `Yup.lazy` hoặc cách tương đương, KHÔNG viết `switch` rải rác).

## 3.3 Chính sách chấm điểm mặc định (ghi chú trong `grade.ts` của từng dạng, có test)

- multiple-choice: tính điểm một phần = (số đúng được chọn − số sai được chọn) / tổng số đúng, tối thiểu 0.
- single-choice, word-order: đúng hoàn toàn mới có điểm.
- matching: tỷ lệ cặp ghép đúng. fill-blank: tỷ lệ chỗ trống đúng.
- essay, translation: `status: 'self-check'`, không tự cho điểm, trả `correctAnswer` là đáp án/bản dịch mẫu.
- Chuẩn hóa so sánh chuỗi: `NFC`, bỏ khoảng trắng đầu cuối, gộp khoảng trắng liên tiếp, không phân biệt hoa/thường
  (có cờ `caseSensitive` cho tương lai, mặc định tắt).

## 3.4 Quy tắc hợp lệ của thẻ soạn (schema từng dạng)

| Dạng            | Gợi ý bên phải thẻ soạn                          | Trường riêng và quy tắc                                                                                                                                             |
| --------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| multiple-choice | Đánh dấu các phương án đúng                      | 2–8 lựa chọn, không rỗng, không trùng (không phân biệt hoa thường), ít nhất 1 đáp án đúng                                                                           |
| single-choice   | Chọn một phương án đúng                          | 2–8 lựa chọn, không rỗng, không trùng, đúng 1 đáp án đúng                                                                                                           |
| matching        | Nhập các cặp ghép đúng                           | 2–8 cặp, vế trái và vế phải không rỗng, không trùng trong cùng một vế                                                                                               |
| fill-blank      | Dùng \_\_\_ để đánh dấu chỗ trống                | Ít nhất 1 `___`; số dòng đáp án luôn bằng số `___` (tự đồng bộ khi gõ); mỗi chỗ trống có ít nhất 1 đáp án chấp nhận; có nút "Chèn chỗ trống" chèn `___` tại con trỏ |
| word-order      | Nhập câu hoàn chỉnh, hệ thống sẽ xáo trộn các từ | Câu đúng có từ 2 từ trở lên; xem trước các thẻ từ; từ gây nhiễu tùy chọn                                                                                            |
| essay           | Đáp án mẫu để người học tự đối chiếu             | Đáp án mẫu bắt buộc                                                                                                                                                 |
| translation     | Nhập câu gốc và bản dịch mẫu                     | Chọn chiều dịch; câu gốc và ít nhất 1 bản dịch mẫu bắt buộc                                                                                                         |

Chung: đề bài bắt buộc (tối đa 500 ký tự); điểm trong khoảng 0.5–100; tối đa 5 gợi ý; mỗi gợi ý không rỗng.
Quy tắc "đề bài" áp dụng cho trường `prompt` với nhãn riêng theo `promptLabel`.

# BƯỚC 4: HÀNH VI

## 4.1 Hai biểu mẫu

- Form template (`useTemplateForm`): `title`, `knowledge`, `questions`. Schema ở `templates/schema.ts`
  (cũng sẽ dùng cho import sau này). Lưu template yêu cầu: tiêu đề bắt buộc (1–120 ký tự) và ít nhất 1 câu hỏi.
  Lưu nháp thì KHÔNG validate.
- Form thẻ soạn (`useQuestionBuilderForm`): dữ liệu của câu đang soạn; resolver chọn schema theo `type`
  của `registry`, có tạo lại khi đổi dạng.
- Lưu ý React Hook Form: `useFieldArray` tự sinh khóa `id` và có thể ghi đè trường `id` của dữ liệu. Kiểm tra hành vi của
  phiên bản đang cài. Nếu không chắc, giữ `questions` ngoài `useFieldArray` (dùng `setValue`/`Controller`) và đặt tên khóa
  nội bộ khác `id`. Đừng để định danh câu hỏi/lựa chọn bị mất khi lưu.

## 4.2 Luồng soạn câu hỏi

1. Chọn dạng ở bộ chọn (nhóm `radiogroup`, điều hướng bằng phím mũi tên). Đổi dạng khi thẻ soạn đã có nội dung chưa lưu:
   hỏi xác nhận "Đổi dạng sẽ xóa nội dung đang soạn. Tiếp tục?". Chưa có nội dung thì đổi ngay.
2. Điền các trường (phần riêng do `Editor` của dạng đó render). Lỗi hiển thị dưới từng ô, `aria-invalid`.
   Chỉ hiện lỗi sau khi người dùng rời ô hoặc bấm nút, KHÔNG báo lỗi ngay khi mở thẻ.
3. Bấm "Thêm vào template": validate toàn bộ -> thêm vào cuối danh sách -> đặt lại thẻ soạn (giữ nguyên dạng đã chọn,
   điểm về mặc định) -> đưa focus về ô "Đề bài" -> thông báo "Đã thêm câu {n}" (Toast hoặc vùng `aria-live`).
4. Trong ô nhập lựa chọn, phím Enter thêm lựa chọn mới bên dưới và chuyển focus vào đó. Ở các ô khác, Enter KHÔNG gửi form.
5. Sửa: bấm một câu trong danh sách (kể cả bằng phím Enter/Space) -> nạp vào thẻ soạn, chọn đúng dạng, cuộn thẻ soạn vào
   tầm nhìn -> nút "Cập nhật câu hỏi" + "Hủy sửa". Cập nhật giữ nguyên `id` và vị trí.
   Câu đang sửa bị xóa hoặc người dùng đổi sang sửa câu khác khi có thay đổi chưa lưu: hỏi xác nhận.
6. Xóa: Confirm Dialog "Xóa câu {n}? Thao tác này không thể hoàn tác." Sau khi xóa, focus chuyển sang câu kế tiếp,
   hoặc tiêu đề danh sách nếu hết câu.
7. Lên/xuống: đổi vị trí, giữ focus ở nút vừa bấm, thông báo vị trí mới qua vùng `aria-live`. Nút bị vô hiệu ở đầu/cuối danh sách.

## 4.3 Danh sách câu hỏi

- Số câu và tổng điểm tính bằng hàm thuần (đơn vị 0.1, định dạng "6.0 điểm"). Số câu dùng từ "câu hỏi".
- Trạng thái rỗng: "Chưa có câu hỏi nào. Chọn một dạng bài tập và soạn câu hỏi đầu tiên." (dùng Empty State của shared).
- Nội dung xem trước một dòng, cắt bớt khi dài (tối đa 2 dòng), lấy từ `summarize()` của registry.

## 4.4 Lưu nháp tự động

- Khi người dùng thay đổi form template (tiêu đề, kiến thức, danh sách câu), sau 1000ms không thay đổi thì ghi bản nháp
  vào store `useTemplateDraftStore` (Zustand + persist qua `shared/lib/storage`), khóa theo `'new'` hoặc `id` template.
  Dùng `useDebounce` của shared. KHÔNG tự lưu khi form còn nguyên trạng thái ban đầu.
- Trạng thái hiển thị ở thanh đầu thẻ trái (vùng `aria-live="polite"`):
  "Chưa có thay đổi" -> "Đang lưu nháp…" -> "Đã lưu nháp · HH:mm" (24 giờ). Lỗi ghi (hết dung lượng...): "Không thể lưu nháp" kèm
  gợi ý "Hãy lưu template để tránh mất dữ liệu". Bắt lỗi, không để ứng dụng crash.
- Mở `/templates/new` hoặc `/templates/:id/edit` mà có bản nháp: hộp thoại "Bạn có bản nháp chưa lưu lúc {HH:mm}. Khôi phục?"
  với hai nút "Khôi phục" và "Bỏ bản nháp". Với chế độ sửa, chỉ hỏi khi bản nháp mới hơn `updatedAt` của template.
- Lưu template thành công thì xóa bản nháp tương ứng.

## 4.5 Lưu template

- Bấm "Lưu template": validate bằng schema template. Có lỗi: đưa focus tới ô lỗi đầu tiên, hiện thông báo tổng
  "Vui lòng kiểm tra lại các trường được đánh dấu" và (nếu thiếu câu hỏi) "Template cần ít nhất 1 câu hỏi".
- Hợp lệ: tạo `id`, `createdAt`/`updatedAt` (chuỗi ISO), ghi vào `useTemplateStore` (persist, có `version` và `migrate` rỗng
  để mở rộng sau), xóa bản nháp, Toast "Đã lưu template", chuyển hướng
  `/templates/:id/edit` với `replace: true` (tránh tạo trùng khi bấm Lưu lần nữa).
- Chế độ sửa: id không tồn tại thì hiển thị trang 404 của ứng dụng (ném `Response` 404 từ loader của route).
- Nút "Lưu template" ở trạng thái đang lưu thì vô hiệu hóa và có `aria-busy`.

## 4.6 Xem trước

- Bấm "Xem trước": mở Modal lớn, đọc dữ liệu HIỆN TẠI của form (chưa cần lưu).
- Nội dung: tiêu đề, kiến thức (RichTextViewer), rồi từng câu hỏi qua `Player` của registry. Mỗi câu có nút "Kiểm tra" dùng
  `grade()` và hiển thị phản hồi (đúng/sai/tự đối chiếu, đáp án). Trạng thái làm bài chỉ nằm trong bộ nhớ,
  KHÔNG ghi vào store nào.
- Không có câu hỏi: hiển thị trạng thái rỗng.
- `templates` KHÔNG được import từ `practice`. Dùng trực tiếp `Player`/`grade` từ `exercises`.

## 4.7 Đếm từ và nhận diện ngôn ngữ (thanh trạng thái của trình soạn)

- `htmlToPlainText(html)` trong `shared/lib`: dùng `DOMParser` (không thực thi script), lấy văn bản thuần, giữ ngắt dòng hợp lý.
- `countWords(text)`: tách theo khoảng trắng sau chuẩn hóa NFC; chuỗi rỗng trả 0.
- `detectLanguages(text)`: hàm thuần, KHÔNG dùng thư viện. Ví dụ hướng làm: có từ chứa chữ đặc thù tiếng Việt
  (ă, â, đ, ê, ô, ơ, ư và các dấu thanh) thì có tiếng Việt; có từ chỉ gồm chữ ASCII từ 3 ký tự trở lên mà không thuộc
  một danh sách nhỏ từ tiếng Việt không dấu thường gặp thì có tiếng Anh. Kết quả: `'Tiếng Việt'`, `'Tiếng Anh'`,
  `'Tiếng Việt & Tiếng Anh'` hoặc rỗng khi chưa có chữ. Chỉ mang tính gợi ý, KHÔNG chặn người dùng.
  Ghi rõ giới hạn của heuristic này trong chú thích và báo cáo.
- Dùng giá trị đã debounce để tránh tính toán mỗi lần gõ.

## 4.8 Rich text

Dùng `RichTextEditor` có sẵn của `shared/components/rich-text`. Nếu chưa hỗ trợ thanh công cụ rút gọn
(prop kiểu `toolbar="basic"`) và thanh trạng thái bên dưới (slot/render prop), BỔ SUNG vào chính component đó
(kèm test), KHÔNG tạo trình soạn thứ hai. `onChange` trả `''` khi rỗng. Nội dung kiến thức lưu dạng HTML.

# BƯỚC 5: CẤU TRÚC FILE (đề xuất, đối chiếu với cấu trúc đang có)

```
src/features/exercises/
├── index.ts                      # public API: registry, types, constants, Player/grade/summarize accessors
├── types.ts, registry.ts, constants.ts   # constants: nhãn, icon, DEFAULT_POINTS, giới hạn, chuỗi "Văn bản chuẩn"
├── lib/                          # hàm thuần dùng chung
│   ├── normalizeText.ts          # NFC, trim, gộp khoảng trắng, so sánh
│   ├── points.ts                 # cộng điểm đơn vị 0.1, định dạng "2.0"
│   └── blanks.ts                 # đếm/tách dấu ___ , đồng bộ danh sách đáp án
├── components/
│   ├── QuestionTypePicker.tsx    # lưới chọn dạng (radiogroup)
│   ├── HintsEditor.tsx           # mục "Gợi ý và giải thích"
│   ├── HintBox.tsx, QuestionFeedback.tsx, PointsInput.tsx (đã có trong thiết kế, dùng lại nếu có)
└── question-types/<dạng>/{Editor,Player}.tsx, schema.ts, grade.ts, summarize.ts, index.ts (+ test cạnh từng file)
src/features/templates/
├── index.ts                      # xuất TemplateEditorPage, store (đọc), types, schema
├── types.ts, schema.ts
├── store/useTemplateStore.ts, store/useTemplateDraftStore.ts
├── hooks/useTemplateForm.ts, useQuestionBuilderForm.ts, useTemplateDraft.ts, useEditorStats.ts
├── lib/ (hàm thuần: tóm tắt tổng điểm, so sánh trạng thái "đã thay đổi")
├── components/
│   ├── KnowledgePanel.tsx        # thẻ trái (tên bài + rich text + thanh trạng thái + DraftStatus)
│   ├── DraftStatus.tsx
│   ├── ExerciseBuilderPanel.tsx  # thẻ "Tạo bài tập": picker + builder + footer
│   ├── QuestionBuilder.tsx       # thẻ soạn, render Editor qua registry
│   ├── QuestionList.tsx, QuestionListItem.tsx
│   ├── TemplatePreviewDialog.tsx
│   └── DraftRestoreDialog.tsx
└── pages/TemplateEditorPage.tsx  # ghép các phần, PageHeader, nút Xem trước / Lưu
src/shared/lib/{htmlToPlainText.ts, countWords.ts, detectLanguages.ts}  (+ test)
```

Component chung còn thiếu mà màn hình cần thì tạo ở `shared/components/ui|form` theo skill
`setup-style-and-shared-components` (có test): Button, Badge, Input Field, Textarea, Checkbox/Radio, NumberStepper,
Segmented control (chọn chiều dịch), Accordion/Collapsible, Confirm Dialog/Modal, Toast, Empty State, PageHeader, Form Field.
Liệt kê chúng trong báo cáo.
Nhớ cập nhật route trong `appRoutes` (nếu chưa có) để `templates/new` và `templates/:id/edit` nạp lười trang soạn,
mỗi route có `handle.title`.

# BƯỚC 6: CÁC ĐỢT LÀM VIỆC

| Đợt                                   | Nội dung                                                                                                                                                                                                    | Kết thúc khi                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| 1. Nền tảng                           | `types`, `constants`, hợp đồng `registry`, `lib/` thuần (normalize, points, blanks), `htmlToPlainText`, `countWords`, `detectLanguages`, `useTemplateStore`, `useTemplateDraftStore`, `templates/schema.ts` | Test hàm thuần và store qua, build qua                                                |
| 2. Màn hình soạn + 2 dạng trắc nghiệm | Đủ Bước 1 và Bước 4 (trừ xem trước) với dạng multiple-choice và single-choice làm trọn vẹn (Editor, Player, schema, grade, summarize); các dạng còn lại tạm KHÔNG hiện trong bộ chọn                        | Dùng được từ đầu đến cuối: soạn, thêm, sửa, xóa, đổi thứ tự, lưu nháp, khôi phục, lưu |
| 3. Năm dạng còn lại                   | fill-blank, word-order, matching, essay, translation (mỗi dạng đủ 5 phần như trên). Bộ chọn hiện đủ 7 dạng, huy hiệu "7 dạng bài tập"                                                                       | Test từng dạng qua                                                                    |
| 4. Xem trước và hoàn thiện            | `TemplatePreviewDialog`, rà a11y, responsive, trạng thái rỗng/lỗi, dọn mã                                                                                                                                   | Toàn bộ kiểm chứng ở Bước 8 qua                                                       |

Làm tuần tự, không nhảy cách. Mỗi đợt chạy kiểm chứng (Bước 8) trước khi sang đợt sau.
Mặc định dừng sau Đợt 2.

# BƯỚC 7: TEST (BẮT BUỘC, theo skill create-component và create-hook)

Vitest + React Testing Library + user-event. Không snapshot, không kiểm tra tên class Tailwind. Tên test mô tả hành vi
bằng tiếng Việt. Tìm phần tử bằng role/label.
Cần có:

1. Hàm thuần: `normalizeText` (NFC so với phân rã, khoảng trắng, hoa/thường), `points` (cộng 0.1, làm tròn, định dạng "2.0"),
   `blanks` (đếm và đồng bộ), `htmlToPlainText` (thẻ lồng nhau, không thực thi `<script>`), `countWords` (rỗng, tiếng Việt),
   `detectLanguages` (Việt, Anh, lẫn, rỗng, chuỗi không dấu mơ hồ).
2. `grade.ts` từng dạng theo chính sách ở 3.3: đúng, sai, một phần, biên (không chọn gì, thừa lựa chọn), chuẩn hóa chuỗi.
3. Schema từng dạng: mỗi quy tắc ở 3.4 có ít nhất 1 test hợp lệ và 1 test không hợp lệ, kèm thông báo tiếng Việt đúng.
4. `Editor` từng dạng (trong form thử bằng `FormProvider`): nhập liệu, thêm/xóa dòng, giới hạn 2–8, Enter thêm lựa chọn,
   lỗi hiển thị với `aria-invalid`.
5. `QuestionTypePicker`: điều hướng mũi tên, `aria-checked`, số dạng lấy từ registry.
6. `useTemplateDraft` (dùng `vi.useFakeTimers()`): không ghi khi chưa thay đổi, ghi sau 1000ms, gộp nhiều thay đổi liên tiếp,
   trạng thái "Đang lưu"/"Đã lưu nháp · HH:mm", lỗi ghi được bắt, cleanup khi unmount.
7. Stores: thêm/cập nhật/xóa template, persist và đọc lại, reset store giữa các test.
8. Trang soạn (render bằng `createMemoryRouter` qua `renderWithProviders`): luồng chọn dạng -> nhập -> "Thêm vào template" -> danh sách và
   tổng điểm cập nhật -> sửa -> đổi thứ tự -> xóa có xác nhận -> "Lưu template" ghi store và chuyển hướng;
   lưu khi thiếu tiêu đề/câu hỏi báo lỗi và đưa focus tới ô lỗi; đổi dạng khi đang soạn có hỏi xác nhận;
   khôi phục và bỏ bản nháp; `/templates/<id sai>/edit` hiển thị 404.
9. `TemplatePreviewDialog` (Đợt 4): hiển thị câu hỏi, "Kiểm tra" cho kết quả đúng, không ghi vào store.
   Hành vi không test được trong jsdom (ví dụ cuộn vào tầm nhìn, vài hành vi ProseMirror): ghi rõ trong báo cáo và nêu cách kiểm tra thủ công,
   không bỏ qua im lặng.

# BƯỚC 8: KIỂM CHỨNG SAU MỖI ĐỢT

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build` (dùng lệnh của trình quản lý gói đang dùng).
2. Quét (kết quả phải rỗng, trừ file test): `<Route[ >/]|<Routes|createRoutesFromElements`, màu `#hex` và `[Npx]` tùy ý trong `.tsx`,
   `any` mới, import `localStorage` trực tiếp.
3. Kiểm tra phụ thuộc: `exercises` không import `templates|practice|library`; `templates` chỉ import `exercises` qua `index.ts`;
   `shared` không import `features` hay `app`; không có `switch(question.type)` trong `templates` và `practice`.
4. Hướng dẫn người dùng kiểm tra bằng mắt: so với mockup (tiêu đề, hai cột, bộ chọn dạng, thẻ soạn, đường kẻ và chân thẻ,
   danh sách), thu nhỏ về mobile, đổi sáng/tối, thao tác chỉ bằng bàn phím, ngắt tab giữa lúc soạn rồi mở lại để thử khôi phục nháp.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI MỖI ĐỢT

1. Đợt đã hoàn thành và những gì còn lại.
2. File đã tạo/sửa và cập nhật trong `AGENTS.md` (nếu có).
3. Component chung đã tạo thêm (và component tự thiết kế vì thiếu mẫu HTML).
4. Kết quả từng lệnh kiểm chứng.
5. Điểm khác mockup hoặc khác bảng ở Bước 2 (nếu có), kèm lý do.
6. Rủi ro và điều chưa chắc (ví dụ: heuristic nhận diện ngôn ngữ, dung lượng lưu trữ của bản nháp, hành vi `useFieldArray`).
7. Việc tiếp theo đề xuất.
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
