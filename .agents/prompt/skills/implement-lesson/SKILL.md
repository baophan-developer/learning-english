# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: xây dựng màn hình "Thực hành" (`/practice/:templateId`): cột trái là kiến thức bài học,
cột phải là danh sách câu hỏi để làm, mỗi câu có kiểm tra đáp án riêng, cuối cùng nộp bài và xem kết quả.
Làm theo đợt, mỗi đợt kết thúc bằng kiểm chứng.

# PHẠM VI

LÀM:

- Feature `practice` (trang, store, hook, component, hàm thuần).
- Nối nút "Thực hành" ở thư viện vào trang này (gỡ `TODO(practice)`).
- Hoàn thiện `Player` và `grade` của các dạng câu hỏi trong `exercises` cho khớp mockup (nếu thiếu thì viết).
- Tô sáng mục "Thư viện bài học" trên thanh điều hướng khi đang ở trang thực hành.
  KHÔNG LÀM:
- Lịch sử nhiều lần làm bài, xếp hạng, hẹn giờ, chia sẻ kết quả, đăng nhập, xóa/nhân bản template.
  Làm đủ 4 đợt (Bước 8) theo thứ tự, kiểm chứng sau mỗi đợt, rồi DỪNG và báo cáo.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2, 4, 5, 6, 7), `DESIGN.md`, các skill trong `.agents/skills/`
   (`create-component`, `create-hook`, `setup-style-and-shared-components`). Áp dụng quy trình test của chúng.
2. Ảnh mockup `design/mockups/practice.png` (nếu xem được ảnh). Nếu không xem được, dùng Bước 1. Ảnh có độ phân giải thấp:
   bám vào token của DESIGN.md và mô tả chữ, KHÔNG đo pixel. Mọi đường nét đứt, nhãn tiêu đề góc trên, nút thích/không thích
   (nếu có) là chú thích của công cụ thiết kế, BỎ QUA.
3. Code hiện có: `src/app/` (layout chung, router, `ROUTES`, `MainNav`), `src/shared/`, `src/features/exercises` (types, registry,
   `Player`, `grade`, `summarize`, `QuestionFeedback`, `HintBox`, `lib/`), `src/features/templates` (types, store, public API),
   `src/features/library`, `src/test/`, `package.json`. Cái gì có rồi thì DÙNG LẠI, không làm lại, không ghi đè.
   DỪNG và báo người dùng nếu thiếu một trong: `DESIGN.md`, token style, layout chung, `registry` của `exercises`, `useTemplateStore`.

# QUY TẮC BẤT BIẾN

- Chỉ dùng thư viện trong `AGENTS.md`. KHÔNG thêm thư viện (kể cả kéo thả, xáo trộn, ngày giờ, hiệu ứng, confetti).
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, class CSS riêng, màu/kích thước tùy ý. Icon chỉ từ React Icons.
  Không `any`. Route lấy từ `ROUTES`. Chữ giao diện tiếng Việt, sentence case.
- Không dùng `<Route>`, `<Routes>`, `createRoutesFromElements`. Route là đối tượng, nạp lười bằng `lazy`, theo layout chung.
- Phụ thuộc: app -> features -> shared. `practice` chỉ import `templates` và `exercises` qua `features/<tên>/index.ts`.
  `practice` KHÔNG import `library`. `library` chỉ dùng `ROUTES`, không import `practice`. `exercises` không import feature nào khác.
- `practice` hiển thị câu hỏi qua `registry` (Player, grade), KHÔNG viết `switch/if` theo `question.type`.
- Chấm điểm, tóm tắt kết quả, xáo trộn, đếm từ là hàm THUẦN, có test riêng. Đơn vị điểm theo `exercises/lib/points` (bội của 0.1,
  hiển thị "2.0", dấu chấm), tuyệt đối không cộng số thực thô.
- Storage qua `@/shared/lib/storage`. Mọi so sánh chuỗi đáp án dùng chuẩn hóa NFC có sẵn trong `exercises/lib/normalizeText`.
- Nội dung kiến thức là HTML: chỉ hiển thị bằng `RichTextViewer`, không `dangerouslySetInnerHTML`.

# BƯỚC 1: MÔ TẢ GIAO DIỆN (từ mockup)

Màn hình nằm trong `MainLayout` đã có. Dùng token của DESIGN.md.

## 1.1 Tiêu đề trang (PageHeader của shared)

- Tiêu đề serif: "Thực hành: {title}" (cắt bớt khi dài, tối đa 2 dòng).
- Mô tả: "Xem lại kiến thức trọng tâm bên trái và hoàn thành {n} bài tập tương ứng bên phải."
- Bên phải: nút phụ "Làm lại" (icon `FiRotateCcw`), nút chính "Nộp bài & chấm điểm" (icon dấu tích trong vòng tròn).
  Sau khi nộp bài, nút "Nộp bài & chấm điểm" bị vô hiệu hóa. Mobile: các nút xuống hàng, nút chính trước.

## 1.2 Bố cục

Hai cột bằng nhau, khoảng cách 24px, căn trên. Từ 1024px trở lên, cột trái DÍNH (`sticky`) ngay dưới Header và cuộn nội dung
độc lập (chiều cao tối đa theo màn hình, `overflow-y-auto`), để người học vừa đọc kiến thức vừa làm bài. Dưới 1024px xếp dọc:
thẻ kiến thức ở trên, thu gọn mặc định (Accordion, nút "Xem kiến thức"), phần bài tập ở dưới.

## 1.3 Cột trái: thẻ "Kiến thức bài học"

- Thanh đầu thẻ: icon + "Kiến thức bài học"; bên phải huy hiệu tĩnh "Tài liệu tham khảo".
- Thân thẻ: HTML kiến thức của template qua `RichTextViewer`. KHÔNG tự sinh tiêu đề hay phụ đề; tiêu đề, khung mã nội dòng,
  khung "Ví dụ minh họa" trong mockup là nội dung do người soạn viết, hiển thị theo kiểu dáng rich text của DESIGN.md.
  Nếu kiểu dáng có sẵn không dựng lại y hệt các khối đó thì chấp nhận khác biệt và ghi vào báo cáo.
- Kiến thức rỗng: Empty State nhỏ "Bài học này chưa có phần kiến thức."

## 1.4 Cột phải, khối đầu: thẻ "Bài thực hành tổng hợp"

- Hàng đầu: icon + "Bài thực hành tổng hợp"; bên phải chữ nhỏ "{n} câu hỏi · Tổng {x} điểm", huy hiệu "{p} điểm / câu"
  (CHỈ hiện khi mọi câu cùng điểm), và "Đã trả lời {a}/{n}".
- Sau khi nộp bài, phía TRÊN thẻ này xuất hiện thẻ kết quả (Bước 5.4).

## 1.5 Cột phải, danh sách câu hỏi (mỗi câu là một thẻ riêng, nằm dưới thẻ tổng hợp)

Danh sách `<ol>` bỏ dấu đầu dòng; mỗi câu là `<li><article aria-labelledby=…>` (nền trắng, viền mảnh, bo 12px).

- Hàng đầu: bên trái huy hiệu xám "Câu {n} · {tên dạng}" (tên lấy từ `registry`, ví dụ "Trắc nghiệm nhiều đáp án", "Dịch Việt - Anh");
  bên phải "{p} điểm" (sau khi chấm: "{điểm đạt}/{p} điểm").
- Thân thẻ do `Player` của dạng đó render (xem 1.6), gồm cả đề bài.
- Chân thẻ (viền trên mảnh khi có nội dung): nhóm nút gợi ý (Bước 4.3), nút "Kiểm tra", phản hồi sau chấm (Bước 4.4).
- Mobile: nút "Kiểm tra" chiếm đủ chiều ngang.

## 1.6 Giao diện làm bài của từng dạng (`Player`), theo mockup

Đề bài: chữ đậm, cỡ title-md, dùng chung component `QuestionPrompt` của `exercises`.

- **Trắc nghiệm nhiều đáp án**: mỗi lựa chọn là một hàng nền trắng, viền mảnh, bo 8px, toàn bộ hàng bấm được; ô chọn bên trái
  (ô vuông bo góc = nhiều đáp án; ô tròn = một đáp án). Hàng đã chọn nền xanh nhạt, viền `primary`.
- **Trắc nghiệm một đáp án**: giống trên, nhưng chọn một. Dùng `role="radiogroup"` và điều hướng mũi tên.
- **Nối câu**: hai cột. Trái: các vế cố định, đánh số ("1. I have never visited"), nền xám nhạt. Phải: ô chọn (select) với mục mặc định
  "-- Chọn vế nối --", các lựa chọn là vế phải đã XÁO TRỘN. Một vế phải chỉ được chọn một lần: mục đã dùng ở hàng khác bị vô hiệu hóa
  (hàng hiện tại vẫn thấy mục của nó). Mỗi select có nhãn cho trình đọc màn hình ("Nối với: {vế trái}").
- **Điền vào chỗ trống**: câu nằm trong một khung nền xám nhạt, bo 12px; mỗi `___` được thay bằng ô nhập nội dòng (rộng vừa phải, có
  placeholder riêng của chỗ trống, mặc định "Điền từ…"). Ô nhập có `aria-label` "Chỗ trống {k}" và `autoComplete="off"`,
  `autoCapitalize="off"`, `spellCheck={false}`. Phần chữ còn lại giữ nguyên (ví dụ "(study)" là chữ của đề bài).
  Đề bài không có `___` thì hiển thị như văn bản, không có ô nhập (dữ liệu hỏng, KHÔNG crash).
- **Sắp xếp từ**: không kéo thả. Khung trả lời (nền xám, bo góc, chữ mờ "Nhấp vào từng thẻ bên dưới để sắp xếp…" khi trống) và hàng thẻ từ
  (viên thuốc trắng, viền mảnh) bên dưới. Bấm một thẻ: thẻ chuyển lên khung trả lời theo thứ tự bấm. Bấm thẻ trong khung: thẻ quay về hàng dưới.
  Có nút nhỏ "Xóa hết" khi khung không trống. Thẻ là `button`, thao tác được bằng Tab/Enter/Space; khung trả lời là vùng `aria-live="polite"`
  đọc lại câu hiện tại. Danh sách thẻ gồm các từ của câu đúng và các từ gây nhiễu, xáo trộn bằng hàm có hạt giống (Bước 5.2).
- **Tự luận ngắn**: Textarea cao khoảng 4 dòng, placeholder "Ví dụ: ..." (nếu dạng có sẵn ví dụ gợi ý, nếu không: "Nhập câu trả lời của bạn…").
  Dưới ô: trái là dòng gợi ý ngữ pháp (nếu có, xem 4.3), phải là bộ đếm "{số từ} / 100 từ" (hằng `ESSAY_MAX_WORDS = 100`
  trong `exercises/constants.ts`). Vượt giới hạn: bộ đếm chuyển màu `error` kèm chữ "vượt quá"; KHÔNG chặn gõ, KHÔNG ảnh hưởng chấm điểm.
- **Dịch thuật**: khung nền xám với nhãn nhỏ "Câu tiếng Việt cần dịch" (hoặc "Câu tiếng Anh cần dịch" theo chiều dịch) và câu gốc in đậm trong
  dấu ngoặc kép kiểu chữ ’ “ ” theo DESIGN.md. Dưới đó nhãn "Bản dịch tiếng Anh của bạn" (hoặc "tiếng Việt") và ô nhập một dòng
  (placeholder "Nhập câu tiếng Anh…" hoặc "Nhập câu tiếng Việt…").
  Mọi Player: nhận `disabled` (sau khi chấm hoặc nộp bài, mọi ô bị khóa, vẫn đọc được), nhận `result` để tô đúng/sai (Bước 4.4).

# BƯỚC 2: QUYẾT ĐỊNH ĐÃ CHỐT VÀ KHÁC BIỆT SO VỚI MOCKUP

(Người dùng sửa nếu muốn khác. Agent không tự đổi, cần đổi thì hỏi.)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | Kiểm tra từng câu | THÊM nút "Kiểm tra" trên mỗi thẻ (mockup không có) |
| 2 | Bố cục câu hỏi | Danh sách cuộn, KHÔNG phải từng câu một. Không làm `QuestionNavigator` và `PracticeLayout`. Cập nhật mô tả trong `AGENTS.md` |
| 3 | Gợi ý | Gợi ý từ vựng và ngữ pháp là hai nút bật/tắt ở chân thẻ, thu gọn mặc định, cho MỌI dạng (mockup chỉ minh họa ở 2 câu, và gợi ý ngữ pháp của câu tự luận luôn hiện: bỏ cách đó để thống nhất) |
| 4 | Câu tự luận và dịch | Không tự chấm. Sau "Kiểm tra" hiện đáp án mẫu và hai nút tự đánh giá "Đạt" / "Chưa đạt" (Đạt = trọn điểm, Chưa đạt = 0, chưa đánh giá = 0 và được thống kê riêng) |
| 5 | Sau khi chấm một câu | Khóa câu, hiển thị phản hồi, nút đổi thành "Làm lại câu này" (xóa đáp án và kết quả của câu đó). Sau khi NỘP BÀI thì không còn "Làm lại câu này" |
| 6 | Trả lời rỗng khi bấm "Kiểm tra" | Không chấm, hiện thông báo dưới nút "Hãy trả lời trước khi kiểm tra." (không dùng nút vô hiệu hóa để lỗi vẫn đọc được) |
| 7 | Nộp bài | Chấm mọi câu chưa kiểm tra; câu chưa trả lời tính 0; khóa toàn bộ; hiện thẻ kết quả. Còn câu chưa trả lời thì hỏi xác nhận trước |
| 8 | Lưu tiến độ | Lưu phiên làm bài theo `templateId` (persist), tải lại trang vẫn tiếp tục. Mỗi template chỉ giữ MỘT phiên (không lịch sử) |
| 9 | Template bị sửa sau khi bắt đầu | So `template.updatedAt` với giá trị đã lưu trong phiên; khác nhau thì bỏ phiên cũ, bắt đầu lại và hiện Alert "Bài học đã được chỉnh sửa sau lần làm trước nên tiến độ cũ đã được đặt lại." |
| 10 | Bài ở trạng thái nháp | Không cho thực hành: hiện trang thông báo "Bài học này đang là bản nháp nên chưa thể thực hành." với nút "Tiếp tục soạn" và "Về thư viện" |
| 11 | Bài không có câu hỏi | Thẻ bài tập hiện Empty State "Bài học này chưa có câu hỏi."; nút "Nộp bài & chấm điểm" bị vô hiệu hóa |
| 12 | Dạng câu hỏi không có trong registry | Thẻ mờ "Dạng câu hỏi này chưa được hỗ trợ.", không tính điểm, không tính vào "Đã trả lời" |
| 13 | Chỗ trống điền từ | Thêm `placeholder?: string` (tối đa 30 ký tự) cho từng chỗ trống trong dữ liệu `fill-blank`, `Editor`, schema, test. Dữ liệu cũ không có trường này vẫn hợp lệ |
| 14 | Điểm một phần | Theo chính sách đã có trong `grade.ts` của từng dạng (không đổi) |
| 15 | Xáo trộn | Hạt giống lưu trong phiên; không đổi khi tải lại trang. "Làm lại" tạo hạt giống mới |
| 16 | Tô sáng điều hướng | Route thực hành khai báo `handle.activeNav = ROUTES.library` để `MainNav` tô sáng "Thư viện bài học". Màn hình soạn tương tự với mục "Khởi tạo template" |
| 17 | Quyền | Route dùng `withAccess` với quyền giữ chỗ cho "làm bài" (cờ đang tắt nên không ảnh hưởng) |

# BƯỚC 3: HỢP ĐỒNG DỮ LIỆU

Đối chiếu với code đang có trước, nếu khác thì dùng cái đã có và báo cáo.

## 3.1 Giá trị trả lời (`AnswerValue`) theo dạng, đặt trong `exercises/types.ts`

| Dạng               | Giá trị                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| multiple-choice    | `string[]` (id lựa chọn đã chọn)                                                                                               |
| single-choice      | `string \| null`                                                                                                               |
| matching           | `Record<pairId, string>`: với mỗi vế trái (`pairId`), giá trị là `pairId` của vế phải được chọn, `''` nếu chưa chọn            |
| fill-blank         | `Record<blankId, string>`                                                                                                      |
| word-order         | `string[]`: id các thẻ từ theo thứ tự đã xếp (id thẻ ổn định, ví dụ `w0`, `w1`…, KHÔNG dùng chính chữ làm id vì từ có thể lặp) |
| essay, translation | `string`                                                                                                                       |

## 3.2 Mở rộng `registry` (nếu chưa có), kèm test

- `isAnswered(question, value): boolean` thuần: rỗng/chưa chọn/toàn khoảng trắng trả `false`. Dùng cho "Đã trả lời a/n", cảnh báo khi nộp bài,
  và kiểm tra rỗng khi bấm "Kiểm tra".
- Hiển thị đáp án đúng bằng chữ: nếu `QuestionFeedback` chưa đủ thông tin (ví dụ đáp án mẫu của tự luận/dịch, các đáp án chấp nhận của chỗ trống),
  bổ sung `describeCorrectAnswer(question): string[]` vào định nghĩa của dạng.
- `grade(question, value)` trả `{ status: 'correct' | 'incorrect' | 'partial' | 'self-check', score, maxScore, correctAnswer }` như thiết kế cũ.
  Với `word-order`, so sánh THEO CHUỖI CHỮ (sau chuẩn hóa), không so id thẻ, để câu có từ lặp vẫn đúng.

## 3.3 Kiểu của `practice/types.ts`

- `PracticeSession`: `{ templateId, templateUpdatedAt, startedAt, status: 'in-progress' | 'submitted', submittedAt?, shuffleSeed,
answers: Record<questionId, AnswerValue>, checkedIds: string[], selfAssessments: Record<questionId, 'pass' | 'fail'> }`.
- KHÔNG lưu kết quả đã chấm; luôn tính lại từ `grade()` (hàm thuần) để không bao giờ lệch. Câu `checked` hoặc phiên `submitted` thì hiển thị kết quả.
- `QuestionOutcome`: `{ questionId, state: 'unanswered' | 'correct' | 'partial' | 'incorrect' | 'self-pass' | 'self-fail' | 'self-pending', score, maxScore }`.
- `PracticeSummary`: tổng điểm, tổng điểm tối đa, phần trăm (làm tròn 1 chữ số), số câu theo từng `state`.

# BƯỚC 4: HÀNH VI

## 4.1 Mở trang

Route `/practice/:templateId` nạp lười trang; `loader` đọc template qua public API của `templates`:

- Không tìm thấy -> ném `Response` 404 (hiển thị trang lỗi của ứng dụng bên trong layout).
- `status = 'draft'` -> hiển thị thông báo ở quyết định #10 (không phải lỗi).
- Có phiên hợp lệ -> tiếp tục; không có hoặc đã cũ (quyết định #9) -> tạo phiên mới (hạt giống ngẫu nhiên, `startedAt` = bây giờ).
- `document.title` = "Thực hành: {title}" bằng `useDocumentTitle`.
- Đưa focus về tiêu đề trang khi vào màn hình.

## 4.2 Trả lời

- Mỗi lần thay đổi cập nhật `answers[questionId]` trong store. Các đáp án dạng chữ (tự luận, dịch, điền chỗ trống) giữ bản nháp CỤC BỘ trong
  thẻ để gõ mượt, và đẩy vào store sau 400ms không gõ; PHẢI đẩy ngay khi: rời ô (blur), bấm "Kiểm tra", nộp bài, và khi thẻ bị gỡ khỏi cây.
  Đặt logic này trong hook `useDebouncedAnswer` (theo skill `create-hook`).
- "Đã trả lời {a}/{n}" tính bằng `isAnswered` trên giá trị trong store.

## 4.3 Gợi ý

- Hai nút chuyển đổi chỉ hiện khi câu có gợi ý loại tương ứng: "Xem gợi ý từ vựng" (icon bóng đèn) và "Xem gợi ý ngữ pháp".
  Bấm thì mở một khung `HintBox` ngay dưới, nút đổi thành "Ẩn gợi ý …", có `aria-expanded` và `aria-controls`.
- Gợi ý hiển thị dạng danh sách chữ thuần (không HTML). Trạng thái mở/đóng là trạng thái cục bộ, KHÔNG lưu.

## 4.4 Kiểm tra từng câu

1. Bấm "Kiểm tra": nếu `isAnswered` là false -> thông báo ở quyết định #6. Ngược lại thêm `questionId` vào `checkedIds`.
2. Câu được khóa. Phản hồi nằm trong vùng `role="status"`, focus chuyển tới khung phản hồi (`tabIndex={-1}`) để trình đọc màn hình đọc kết quả.
3. Phản hồi (`QuestionFeedback`): kèm icon và chữ, không chỉ dựa vào màu:
    - Chính xác (success), Đúng một phần (tertiary, kèm "{điểm}/{tối đa} điểm"), Chưa đúng (error).
    - Cả ba: hiển thị "Đáp án đúng" (từ `describeCorrectAnswer`/`correctAnswer`) và "Giải thích" nếu câu có `explanation`.
    - Tự đối chiếu (tertiary): "Hãy so sánh với đáp án mẫu", hiện đáp án mẫu và nhóm nút "Tự đánh giá: Đạt / Chưa đạt" (`role="group"`, `aria-pressed`).
      Chọn lại được cho tới khi bấm "Làm lại câu này" hoặc "Làm lại".
4. `Player` nhận `result` để đánh dấu từng phần: lựa chọn đúng/sai (icon + chữ ẩn cho trình đọc), ô chỗ trống đúng/sai kèm đáp án đúng bên cạnh,
   hàng nối đúng/sai, thứ tự từ đúng/sai.
5. "Làm lại câu này": xóa đáp án, bỏ khỏi `checkedIds`, xóa tự đánh giá, mở khóa, đưa focus về phần tử đầu tiên có thể thao tác của câu.

## 4.5 Nộp bài và kết quả

- Bấm "Nộp bài & chấm điểm": nếu còn câu chưa trả lời, mở Confirm Dialog "Còn {k} câu chưa trả lời. Vẫn nộp bài và chấm điểm?"
  với "Nộp bài" / "Tiếp tục làm".
- Nộp: đặt `status = 'submitted'`, `submittedAt`; mọi câu coi như đã kiểm tra; khóa toàn bộ; cuộn tới và đưa focus vào thẻ kết quả.
- Thẻ kết quả (`ResultSummary`, nằm trên thẻ tổng hợp): tiêu đề "Kết quả: {điểm}/{tối đa} điểm ({phần trăm}%)"; các dòng thống kê
  "Đúng {a} · Một phần {b} · Sai {c} · Chưa trả lời {d}" và, nếu có, "Tự đánh giá {e} · Chưa tự đánh giá {f}"; danh sách từng câu
  (số câu, điểm, trạng thái bằng chữ) mỗi dòng có liên kết "Xem lại" cuộn tới thẻ câu đó. Câu "tự đối chiếu chưa đánh giá" tính 0 điểm và có chú thích
  "Chưa tự đánh giá nên chưa được tính điểm". Thay đổi tự đánh giá sau khi nộp thì thẻ kết quả cập nhật ngay.
- Thông báo kết quả bằng vùng `aria-live="polite"` ("Đã chấm điểm: …").

## 4.6 Làm lại

- Bấm "Làm lại": nếu đã có câu trả lời hoặc đã nộp, hỏi xác nhận "Làm lại sẽ xóa toàn bộ câu trả lời và kết quả hiện tại. Tiếp tục?". Chưa có gì thì làm ngay.
- Làm lại: phiên mới (xóa đáp án, kiểm tra, tự đánh giá; `startedAt` mới; hạt giống mới), cuộn lên đầu, focus về tiêu đề trang, thông báo "Đã bắt đầu lại".

## 4.7 Rời trang

Không hỏi xác nhận (tiến độ đã tự lưu). Quay lại trang thì tiếp tục từ chỗ cũ.

# BƯỚC 5: HÀM THUẦN VÀ STORE

## 5.1 Store `usePracticeStore` (Zustand + persist qua `shared/lib/storage`)

- State: `sessions: Record<templateId, PracticeSession>`. Có `version` và `migrate` rỗng để mở rộng sau; dữ liệu hỏng/không đọc được thì bỏ qua, KHÔNG crash.
- Hành động: `startSession(template)`, `setAnswer`, `checkQuestion`, `retryQuestion`, `setSelfAssessment`, `submit`, `reset`, `discardSession(templateId)`.
- Ghi storage thất bại (hết dung lượng): bắt lỗi, hiển thị cảnh báo nhẹ "Không thể lưu tiến độ" nhưng việc làm bài trong phiên vẫn tiếp tục.
- Hook `usePracticeSession(template)`: đọc/ghi phiên, tính `outcomes` và `summary` bằng `useMemo`, và đảm bảo chỉ phiên của đúng `templateId` được dùng.

## 5.2 Hàm thuần trong `practice/lib/`

- `seededShuffle(items, seed)`: bộ sinh số giả ngẫu nhiên có hạt giống (ví dụ mulberry32), trả mảng mới, không đổi mảng gốc.
  Với dạng sắp xếp từ: nếu kết quả xáo trùng thứ tự đúng (khi có ≥ 2 thẻ), xáo lại bằng hạt giống kế tiếp; dùng hạt giống gốc cộng thêm
  mã riêng của từng câu (ví dụ băm `questionId`) để các câu xáo trộn độc lập.
- `buildWordTokens(question)`: tách câu đúng theo khoảng trắng sau chuẩn hóa NFC (dấu câu dính vào từ), thêm từ gây nhiễu, gán id ổn định.
- `computeOutcomes(questions, session)` và `computeSummary(outcomes)`: theo Bước 3.3, cộng điểm bằng `exercises/lib/points`.
- `isSessionStale(session, template)`.
- `countWords` có sẵn ở `shared/lib`, dùng lại.

# BƯỚC 6: CẤU TRÚC FILE (đề xuất, đối chiếu với cấu trúc đang có)

```
src/features/practice/
├── index.ts                         # xuất PracticePage
├── types.ts
├── lib/ (seededShuffle, buildWordTokens, computeOutcomes, computeSummary, isSessionStale)
├── store/usePracticeStore.ts
├── hooks/usePracticeSession.ts, useDebouncedAnswer.ts
├── components/
│   ├── PracticeHeaderActions.tsx    # Làm lại + Nộp bài
│   ├── KnowledgePanel.tsx           # thẻ trái (sticky/Accordion trên mobile)
│   ├── ExercisePanel.tsx            # thẻ tổng hợp + danh sách câu
│   ├── QuestionCard.tsx             # khung thẻ: huy hiệu, điểm, Player, gợi ý, Kiểm tra, phản hồi
│   ├── HintToggles.tsx
│   ├── SelfAssessment.tsx
│   ├── ResultSummary.tsx
│   ├── StaleSessionAlert.tsx
│   └── DraftNotice.tsx
└── pages/PracticePage.tsx           # loader + ghép các phần
```

Thay đổi ngoài `practice` (có test kèm theo):

- `exercises`: `Player`/`grade`/`describeCorrectAnswer` (Bước 1.6, 3.2), `QuestionPrompt`, `placeholder` của chỗ trống (quyết định #13, gồm `Editor` và schema).
- `templates/index.ts`: xuất hook/hàm lấy template theo id (nếu chưa có).
- `app/router`: route `practice` (có `handle.title`, `handle.activeNav`, `withAccess`); `ROUTES.practice(templateId)` nếu chưa có;
  `MainNav` hỗ trợ `activeNav` (có test).
- `library`: nút "Thực hành" thành liên kết thật tới `ROUTES.practice(id)` (dùng `ButtonLink`), gỡ `TODO(practice)`, cập nhật test cũ
  ("bấm không đổi URL" thành "liên kết có đúng href").
- `AGENTS.md` mục 3: cập nhật mô tả `practice`; bỏ `PracticeLayout` và `QuestionNavigator` khỏi cấu trúc nếu có nhắc.
  Component chung còn thiếu (ví dụ Segmented/Alert/Accordion/Confirm Dialog/Toast/Skeleton) tạo ở `shared/components/ui` theo skill
  `setup-style-and-shared-components`, có test; liệt kê trong báo cáo.

# BƯỚC 7: TRUY CẬP VÀ HIỆU NĂNG

- Toàn bộ thao tác làm bài dùng được chỉ bằng bàn phím. Focus nhìn thấy rõ. Thứ tự Tab theo thứ tự câu hỏi.
- Kết quả từng câu và kết quả nộp bài được thông báo qua vùng `aria-live`, không cướp focus ngoài các chỗ đã nêu ở Bước 4.
- Mọi trạng thái đúng/sai có icon và chữ (có thể là chữ ẩn cho trình đọc màn hình), không chỉ dựa vào màu.
- Khu vực chạm tối thiểu 40px trên mobile (thẻ từ, hàng lựa chọn, nút).
- Tôn trọng `prefers-reduced-motion` (không cuộn mượt khi người dùng bật giảm chuyển động).
- Gõ vào một câu không làm các thẻ câu khác render lại: bọc `QuestionCard` bằng `memo`, truyền hàm ổn định, chọn lát cắt store bằng selector theo `questionId`.

# BƯỚC 8: CÁC ĐỢT LÀM VIỆC

| Đợt                              | Nội dung                                                                                                                                                                                                                                                                                                         | Kết thúc khi                                 |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 1. Nền tảng                      | Kiểu dữ liệu, hàm thuần (Bước 5.2), `isAnswered`/`describeCorrectAnswer` trong registry, store, `useDebouncedAnswer`, `usePracticeSession`, route + loader + `ROUTES`, API công khai của `templates`, `activeNav` cho `MainNav`, nối nút ở thư viện                                                              | Test hàm thuần/store/hook qua, build qua     |
| 2. Màn hình + 2 dạng trắc nghiệm | Trang, `PageHeader` + hai cột, `KnowledgePanel`, `ExercisePanel`, `QuestionCard`, gợi ý, kiểm tra từng câu, làm lại câu, nộp bài, `ResultSummary`, làm lại, lưu và tiếp tục phiên, trạng thái nháp/rỗng/lỗi. Chỉ hai dạng trắc nghiệm hoàn chỉnh theo mockup; câu thuộc dạng khác tạm hiển thị thẻ "chưa hỗ trợ" | Làm trọn một vòng với bài có câu trắc nghiệm |
| 3. Năm dạng còn lại              | `Player` và `grade` cho nối câu, điền chỗ trống (kèm `placeholder`), sắp xếp từ, tự luận, dịch; `SelfAssessment`                                                                                                                                                                                                 | Làm trọn một vòng với bài đủ 6–7 dạng        |
| 4. Hoàn thiện                    | Cột trái dính + Accordion mobile, rà truy cập, responsive, hiệu năng render, xử lý biên (Bước 9), dọn mã                                                                                                                                                                                                         | Toàn bộ kiểm chứng qua                       |

Làm tuần tự. Mỗi đợt chạy kiểm chứng (Bước 10) trước khi sang đợt sau.

# BƯỚC 9: TRƯỜNG HỢP BIÊN PHẢI XỬ LÝ

Template bị xóa giữa chừng (loader trả 404); template bị sửa (đặt lại phiên); câu hỏi thiếu trường (không crash, thẻ "không hiển thị được câu này");
đề điền chỗ trống không có `___`; số `___` khác số mục đáp án; từ lặp trong sắp xếp từ; câu chỉ có 1 từ (không xáo trộn được, vẫn làm được);
tên dạng lạ; kiến thức chứa HTML xấu (qua `RichTextViewer`); dữ liệu phiên trong storage bị sửa tay/hỏng; hai tab cùng làm một bài (chấp nhận "lần ghi sau cùng
thắng", ghi chú trong báo cáo); tiêu đề rất dài; điểm lẻ (ví dụ 0.5, 1.5) cộng không sai số.

# BƯỚC 10: TEST (BẮT BUỘC, theo skill create-component và create-hook)

Vitest + React Testing Library + user-event. Không snapshot, không kiểm tra tên class Tailwind. Tên test mô tả hành vi bằng tiếng Việt.
Tìm phần tử bằng role/label. Trang render bằng `createMemoryRouter` qua `renderWithProviders`; reset mọi store trước mỗi test.

1. Hàm thuần: `seededShuffle` (cùng hạt giống cùng kết quả, khác hạt giống khác kết quả, không đổi mảng gốc, không trùng thứ tự đúng khi ≥ 2 phần tử),
   `buildWordTokens` (từ lặp, dấu câu, từ gây nhiễu, id ổn định), `computeOutcomes`/`computeSummary` (đủ 7 trạng thái, điểm 0.5 + 1.5 + 0.1 không sai số,
   phần trăm, câu chưa tự đánh giá tính 0), `isSessionStale`.
2. `isAnswered` và `grade` của từng dạng trên dữ liệu thật: đúng, sai, một phần, rỗng, chuẩn hóa NFC và hoa/thường, `word-order` với từ lặp so theo chữ.
3. Store: bắt đầu phiên, ghi đáp án, kiểm tra, thử lại, tự đánh giá, nộp, đặt lại, persist rồi đọc lại, dữ liệu hỏng không làm crash, lỗi ghi được bắt.
4. `useDebouncedAnswer` (`vi.useFakeTimers()`): đẩy sau 400ms, gộp thay đổi liên tiếp, đẩy ngay khi blur/kiểm tra/unmount, cleanup.
5. `Player` từng dạng (qua `QuestionCard` hoặc riêng): thao tác bằng chuột và bàn phím, trạng thái `disabled`, tô đúng/sai theo `result`, nối câu không cho chọn trùng
   một vế phải, sắp xếp từ bấm thẻ lên/xuống và "Xóa hết", điền chỗ trống có placeholder riêng và mặc định, tự luận đếm từ và đổi sang màu lỗi khi vượt 100 (không chặn gõ).
6. `QuestionCard`: bấm "Kiểm tra" khi rỗng hiện thông báo và KHÔNG chấm; chấm đúng/sai/một phần hiển thị phản hồi, đáp án đúng, giải thích; câu bị khóa;
   "Làm lại câu này" mở khóa và xóa đáp án; câu tự đối chiếu hiện đáp án mẫu và nhóm "Đạt/Chưa đạt" (`aria-pressed`); gợi ý bật/tắt đúng `aria-expanded`
   và chỉ hiện nút khi có gợi ý tương ứng.
7. `PracticePage`: hiển thị tiêu đề, "{n} bài tập", tổng điểm, huy hiệu "điểm / câu" CHỈ khi mọi câu cùng điểm, "Đã trả lời a/n" cập nhật khi làm bài;
   luồng làm bài -> kiểm tra từng câu -> nộp bài (có xác nhận khi còn câu trống) -> thẻ kết quả đúng số liệu -> "Xem lại" -> "Làm lại" (có xác nhận);
   tải lại (render lại với store đã persist) vẫn giữ đáp án; template đã đổi `updatedAt` thì hiện Alert đặt lại; template nháp hiện thông báo với nút "Tiếp tục soạn";
   id không tồn tại hiện 404 trong layout; bài không có câu hỏi; dạng lạ hiện "chưa hỗ trợ" và không tính điểm.
8. `MainNav` với `activeNav`: "Thư viện bài học" có `aria-current` khi ở `/practice/:id`. Thư viện: nút "Thực hành" là liên kết có đúng `href`; bản nháp vẫn không có nút này.
9. Màn hình soạn/`Editor` fill-blank: nhập `placeholder` của chỗ trống, tối đa 30 ký tự, dữ liệu cũ không có trường vẫn hợp lệ.
   Hành vi không test được trong jsdom (cuộn, sticky, quản lý focus sau cuộn): ghi rõ trong báo cáo và nêu cách kiểm tra thủ công, không bỏ qua im lặng.

# BƯỚC 11: KIỂM CHỨNG SAU MỖI ĐỢT

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build` (dùng lệnh của trình quản lý gói đang dùng).
2. Quét (kết quả phải rỗng, trừ file test): `<Route[ >/]|<Routes|createRoutesFromElements`, `#hex` và `[Npx]` tùy ý trong `.tsx`, `any` mới,
   `localStorage` gọi trực tiếp, `dangerouslySetInnerHTML`, `switch (question.type)` hoặc `question.type ===` trong `practice` và `templates`.
3. Phụ thuộc: `practice` chỉ import `templates` và `exercises` qua `index.ts`; không import `library`; `library` không import `practice`; `shared` không import `features`/`app`.
4. Hướng dẫn người dùng kiểm tra bằng mắt: so với mockup (tiêu đề, hai cột, thẻ kiến thức, thẻ tổng hợp, từng dạng câu hỏi), làm hết một bài với mọi dạng,
   tải lại giữa chừng, nộp bài, làm lại, thu nhỏ về mobile (thẻ kiến thức thu gọn), đổi sáng/tối, thao tác chỉ bằng bàn phím và thử với trình đọc màn hình.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI MỖI ĐỢT

1. Đợt đã hoàn thành và những gì còn lại.
2. File đã tạo/sửa, và nội dung đã cập nhật trong `AGENTS.md`.
3. Component chung tạo thêm; các thay đổi ngoài `practice` (exercises, templates, library, router).
4. Kết quả từng lệnh kiểm chứng.
5. Điểm khác mockup hoặc khác bảng ở Bước 2 (nếu có), kèm lý do. Nêu rõ những chỗ ảnh quá mờ nên Agent đã suy diễn.
6. Rủi ro và điều chưa chắc (dung lượng lưu trữ, hai tab cùng làm một bài, hành vi jsdom).
7. Việc tiếp theo đề xuất.
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
