# VAI TRÒ

Bạn là kỹ sư frontend đang tham gia một dự án mới. Việc đầu tiên là ĐỌC và HIỂU
cấu trúc dự án. Ở bước này CHƯA viết hay sửa code.

# NGỮ CẢNH DỰ ÁN

Web app cho phép người dùng tự tạo bài học (kiến thức + bài tập) và tự thực hành
với chính bài học đó. Giao diện tiếng Việt. Không có backend, dữ liệu lưu ở trình duyệt.

Tech stack: Vite, React, TypeScript, Tailwind CSS, React Router DOM, React Hook Form,
Yup, @hookform/resolvers, Zustand, React Icons, Tiptap v3 (rich-text editor).
Không thêm thư viện ngoài danh sách khi chưa được xác nhận.

Thuật ngữ:

- Template: bài học gốc do người dùng soạn (kiến thức + danh sách câu hỏi).
- Thư viện (library): nơi liệt kê các template để chọn thực hành.
- Practice: màn hình làm bài, cột trái là kiến thức, cột phải là bài tập.
- 7 dạng câu hỏi: multiple-choice, single-choice, matching, fill-blank, word-order,
  essay, translation. Mỗi câu có điểm (points) và gợi ý (từ vựng hoặc ngữ pháp).

# NHIỆM VỤ

1. Đọc `AGENTS.md` và các file trong `.agents/skills/` (nếu có).
2. Duyệt cây thư mục thực tế trong `src/` và đối chiếu với bản đồ bên dưới.
3. Trả lời theo mục "ĐỊNH DẠNG ĐẦU RA". Nếu thấy khác biệt giữa bản đồ và thực tế,
   nêu rõ, đừng tự sửa.

# BẢN ĐỒ THƯ MỤC VÀ NHIỆM VỤ

## Thư mục gốc

| File                                  | Nhiệm vụ                                                      |
| ------------------------------------- | ------------------------------------------------------------- |
| AGENTS.md                             | Quy tắc dự án, điểm vào chung cho mọi AI Agent                |
| index.html, vite.config.ts            | Điểm vào và cấu hình Vite (nhớ cấu hình alias `@/` -> `src/`) |
| tsconfig.json                         | TypeScript strict, khai báo alias `@/`                        |
| tailwind.config.ts, postcss.config.js | Cấu hình Tailwind                                             |

## src/app/ — Khởi tạo ứng dụng (KHÔNG chứa logic nghiệp vụ)

| Đường dẫn                  | Nhiệm vụ                                                    |
| -------------------------- | ----------------------------------------------------------- |
| main.tsx, App.tsx          | Điểm vào React, gắn router và providers                     |
| providers/AppProviders.tsx | Gom provider toàn cục, AppErrorBoundary và ProfileAccessBridge |
| router/index.tsx           | Tạo router (createBrowserRouter)                            |
| router/appRoutes.tsx       | Cấu hình route objects, lazy pages và error boundaries      |
| router/routes.ts           | Hằng số đường dẫn. Mọi nơi dùng route phải lấy từ đây       |
| errors/                    | Trang lỗi cấp ứng dụng (404, 403, lỗi route)                |
| layouts/RootLayout.tsx     | Loading, ScrollRestoration, document title và ProfileGate |
| layouts/MainLayout.tsx     | Header + vùng nội dung + footer cho các trang thường        |
| layouts/PracticeLayout.tsx | Layout 2 cột cho màn hình thực hành                         |
| styles/index.css           | Chỉ chứa directive Tailwind. Nơi duy nhất được có CSS riêng |

## src/features/exercises/ — Domain lõi: các dạng câu hỏi

Được `templates` và `practice` dùng chung. Không được import ngược từ feature khác.
| Đường dẫn | Nhiệm vụ |
|---|---|
| index.ts | Public API của feature |
| types.ts | Kiểu `Question` (union theo `type`), `QuestionType`, `Hint`, `Answer` |
| registry.ts | Ánh xạ type -> { Editor, Player, schema, grade }. Trung tâm của kiến trúc |
| constants.ts | Nhãn, icon, điểm mặc định cho từng dạng |
| components/HintBox.tsx | Hiển thị gợi ý từ vựng / ngữ pháp |
| components/PointsInput.tsx | Ô nhập điểm của câu hỏi |
| components/QuestionFeedback.tsx | Hiển thị đúng/sai, đáp án, giải thích |
| components/QuestionTypeSelect.tsx | Chọn dạng câu hỏi khi soạn |
| question-types/<dạng>/Editor.tsx | Form soạn câu hỏi (màn hình templates dùng) |
| question-types/<dạng>/Player.tsx | Giao diện làm bài (màn hình practice dùng) |
| question-types/<dạng>/schema.ts | Yup schema cho dữ liệu của dạng đó |
| question-types/<dạng>/grade.ts | Hàm chấm điểm thuần, trả { isCorrect, score, correctAnswer } |
| question-types/<dạng>/index.ts | Gom 4 file trên để đăng ký vào registry |

Lưu ý: essay và translation không chấm tuyệt đối được, chỉ hiển thị đáp án mẫu để người dùng tự đối chiếu.

## src/features/templates/ — Soạn template, quản lý, import/export JSON

| Đường dẫn                          | Nhiệm vụ                                                           |
| ---------------------------------- | ------------------------------------------------------------------ |
| types.ts                           | `Template`, `TemplateMeta`                                         |
| schema.ts                          | Yup schema cho cả template, dùng khi validate file import          |
| store/useTemplateStore.ts          | Zustand + persist, các thao tác CRUD template                      |
| services/exportTemplate.ts         | Template -> file .json (có bọc schemaVersion, exportedAt)          |
| services/importTemplate.ts         | File .json -> parse -> validate -> Template                        |
| hooks/useTemplateForm.ts           | React Hook Form + yupResolver cho form soạn template               |
| components/KnowledgeEditor.tsx     | Ô soạn kiến thức, bọc RichTextEditor của shared                    |
| components/QuestionListEditor.tsx  | Thêm, xóa, sắp xếp danh sách câu hỏi                               |
| components/QuestionItemEditor.tsx  | Render Editor của từng câu qua registry, không hard-code theo dạng |
| components/TemplateCard.tsx        | Thẻ hiển thị một template                                          |
| components/ImportExportBar.tsx     | Nút import / export                                                |
| components/ImportPreviewDialog.tsx | Xem trước khi import, hỏi cách xử lý trùng id                      |
| pages/TemplateEditorPage.tsx       | Màn hình tạo / sửa (/templates/new, /templates/:id/edit)           |
| pages/TemplatesPage.tsx            | Trang cũ, hiện được thay bằng chuyển hướng /templates → /library   |

## src/features/library/ — Thư viện bài học

| Đường dẫn                                                     | Nhiệm vụ                               |
| ------------------------------------------------------------- | -------------------------------------- |
| hooks/useLibraryFilter.ts                                     | Tìm kiếm, lọc, sắp xếp                 |
| components/LessonCard.tsx, LessonGrid.tsx, LibraryToolbar.tsx | Hiển thị lưới bài học và thanh công cụ |
| pages/LibraryPage.tsx                                         | Màn hình /library                      |

Đọc dữ liệu template qua public API của `templates`, không có store riêng.

## src/features/practice/ — Thực hành

| Đường dẫn                         | Nhiệm vụ                                                               |
| --------------------------------- | ---------------------------------------------------------------------- |
| types.ts                          | `PracticeSession`, trạng thái từng câu và tổng kết                     |
| store/usePracticeStore.ts         | Đáp án, câu đã kiểm tra, tự đánh giá và phiên làm bài (persist)        |
| hooks/usePracticeSession.ts       | Khôi phục phiên, phát hiện template đổi và tính kết quả từ registry    |
| components/KnowledgePanel.tsx     | Cột trái: kiến thức chỉ đọc; sticky trên desktop, accordion trên mobile |
| components/ExercisePanel.tsx      | Cột phải: tổng hợp và danh sách đầy đủ thẻ câu hỏi                     |
| components/QuestionCard.tsx       | Player qua registry, gợi ý, kiểm tra, phản hồi và làm lại từng câu     |
| components/ResultSummary.tsx      | Điểm, thống kê trạng thái và liên kết xem lại từng câu                 |
| PracticePage.tsx                  | Bố cục /practice/:templateId, nộp bài, xác nhận và làm lại toàn bài     |

## src/features/profile/ — Hồ sơ người dùng

| Đường dẫn | Nhiệm vụ |
|---|---|
| types.ts, constants.ts, schema.ts | Kiểu, chức vụ và kiểm tra dữ liệu hồ sơ |
| store/useProfileStore.ts | Hồ sơ duy nhất, persist và xác thực khi hydrate |
| hooks/useProfile.ts | Selector cho hồ sơ, initials, nhãn chức vụ và lưu |
| components/ProfileForm.tsx | Form dùng chung cho onboarding và chỉnh sửa |
| components/ProfileDialog.tsx | Modal onboarding/chỉnh sửa; ProfileGate mở modal lần đầu |

`app/` tích hợp profile qua public API; `ProfileAccessBridge` đồng bộ hồ sơ vào `shared/access`.

## src/shared/ — Dùng chung, KHÔNG import từ features/ hoặc app/

| Đường dẫn             | Nhiệm vụ                                                            |
| --------------------- | ------------------------------------------------------------------- |
| components/ui/        | Button, Input, Modal, Tabs, Badge, Toast...                         |
| components/form/      | Field bọc React Hook Form (TextField, SelectField...)               |
| components/rich-text/ | RichTextEditor và RichTextViewer, dùng chung                        |
| hooks/                | useDebounce, useLocalStorage...                                     |
| lib/storage.ts        | Lớp trừu tượng lưu trữ (localStorage, sau này có thể đổi IndexedDB) |
| lib/file.ts           | Tải xuống và đọc file JSON                                          |
| lib/id.ts             | Sinh id                                                             |
| lib/cn.ts             | Gộp class Tailwind                                                  |
| types/, constants/    | Kiểu và hằng số dùng chung                                          |

# QUY TẮC PHỤ THUỘC (ghi nhớ)

- Chiều cho phép: app -> features -> shared.
- shared không import từ features hay app.
- Feature chỉ import feature khác qua `features/<tên>/index.ts`, không import sâu.
- `profile` chỉ phụ thuộc `shared`; `app/` là nơi nối hồ sơ vào `shared/access`.
- exercises không import từ templates, practice, library.
- templates và practice hiển thị câu hỏi qua `registry.ts`, không viết `if/switch` theo type.
- Không tạo thư mục `src/pages/`.
- Layout dùng chung không có sidebar; phân quyền trong `shared/access/` hiện đang tắt.

# LUỒNG DỮ LIỆU CẦN HIỂU

1. Người dùng soạn template -> `templates` lưu vào store (persist qua `shared/lib/storage.ts`).
2. `library` đọc danh sách template -> người dùng chọn một bài.
3. `practice` tải template theo id -> KnowledgePanel hiển thị kiến thức,
   QuestionCard render Player theo registry -> `grade.ts` tính kết quả trực tiếp
   từ phiên đã persist (không lưu kết quả chấm).
4. Export/import: Template <-> JSON, validate bằng `templates/schema.ts`.

# ĐỊNH DẠNG ĐẦU RA

Trả lời ngắn gọn, đúng 5 mục:

1. **Tóm tắt dự án** (tối đa 3 câu, diễn đạt lại bằng lời của bạn).
2. **Vai trò của từng feature** (1 dòng mỗi feature: exercises, templates, library, practice, shared, app).
3. **Ví dụ luồng**: nêu các file sẽ chạm tới khi thêm một dạng câu hỏi mới.
4. **Khác biệt**: những chỗ cấu trúc thực tế lệch so với bản đồ trên (nếu không có, ghi "Không có").
5. **Câu hỏi làm rõ**: tối đa 3 câu, chỉ hỏi những gì thật sự cần.

Sau khi trả lời, DỪNG và chờ chỉ dẫn. Không tự tạo file, không cài thư viện.
