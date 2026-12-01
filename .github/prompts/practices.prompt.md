Hãy xây dựng chức năng "Kiểm tra" (trang `/practice`) cho ứng dụng English Learning.
Đọc trước:

- `.github/copilot-instructions.md`
- `.github/instructions/forms.instructions.md` (mọi form phải dùng `Form.*` + yup)
- `.github/instructions/styling.instructions.md` (chỉ dùng Tailwind, không viết CSS riêng)

## Mục tiêu

Người dùng chọn một bài học, ứng dụng hiển thị lần lượt từng câu tiếng Việt, người dùng nhập
bản dịch tiếng Anh. Sau khi nộp, từng từ trong câu trả lời được tô **xanh** nếu đúng và **đỏ**
nếu sai. Cuối bài hiển thị kết quả tổng kết.

Dữ liệu bài học lấy từ store có sẵn (`useLessonStore` trong `src/features/lessons`).
KHÔNG sửa store và mô hình dữ liệu. KHÔNG sửa `CreatePage`.

## 1. Luồng sử dụng

1. **Chọn bài học:** hiển thị danh sách bài học (tên + số câu). Bài chưa có câu nào thì
   vô hiệu hoá và ghi chú "Chưa có câu hỏi". Chưa có bài học nào thì hiển thị trạng thái rỗng
   kèm liên kết sang `/create`
2. **Làm bài:** hiển thị từng câu một:
    - Tiến độ (ví dụ "Câu 3/10")
    - Câu tiếng Việt cần dịch
    - Ô nhập câu trả lời tiếng Anh + nút "Kiểm tra"
3. **Xem kết quả câu hiện tại** (sau khi nộp):
    - Hiển thị câu người dùng nhập, từng từ được tô màu đúng/sai
    - Nếu chưa đúng hoàn toàn: hiển thị thêm đáp án đúng và các từ còn thiếu
    - Nút "Câu tiếp theo" (câu cuối thì là "Xem kết quả")
4. **Tổng kết:** số câu đúng hoàn toàn / tổng số câu, danh sách từng câu kèm kết quả,
   nút "Làm lại bài này" và "Chọn bài khác"

Một câu được tính là **đúng** khi mọi từ đều đúng và không thiếu từ nào.

## 2. Quy tắc so sánh (hàm thuần, đặt tại `utils/compareSentences.ts`)

Chuẩn hoá trước khi so sánh (chỉ dùng để so sánh, vẫn hiển thị nguyên văn người dùng nhập):

- Không phân biệt hoa thường
- Bỏ dấu câu (`. , ! ? ; : " ( )`...); GIỮ dấu nháy đơn nằm trong từ (`don't`, `it's`),
  coi nháy cong `’` giống nháy thẳng `'`
- Gộp nhiều khoảng trắng liên tiếp, bỏ khoảng trắng đầu/cuối
- Tách từ bằng khoảng trắng

So khớp bằng thuật toán **LCS (Longest Common Subsequence)** giữa danh sách từ của người dùng
và của đáp án, KHÔNG so sánh theo vị trí. Lý do: nếu người dùng thừa hoặc thiếu một từ,
so theo vị trí sẽ làm tất cả các từ phía sau bị tô đỏ oan.

Chữ ký hàm:

```ts
type WordStatus = "correct" | "incorrect";

interface WordResult {
	text: string; // từ gốc người dùng nhập (giữ nguyên hoa thường, dấu câu)
	status: WordStatus;
}

interface CompareResult {
	isCorrect: boolean;
	words: WordResult[]; // theo thứ tự người dùng nhập
	missingWords: string[]; // các từ có trong đáp án nhưng người dùng bỏ sót
}

function compareSentences(expected: string, actual: string): CompareResult;
```

- Từ nằm trong phần khớp LCS thì `correct`, còn lại `incorrect` (từ thừa hoặc sai)
- Từ của đáp án không khớp được thì đưa vào `missingWords`
- Hàm không phụ thuộc React, không có side effect

## 3. Quản lý trạng thái phiên làm bài

- Dùng hook `usePracticeSession(lesson)` (dùng `useReducer`), đặt tại `hooks/usePracticeSession.ts`
- KHÔNG đưa trạng thái làm bài vào store toàn cục và KHÔNG persist; tải lại trang thì làm lại từ đầu là chấp nhận được
- Trạng thái gồm: chỉ số câu hiện tại, kết quả từng câu đã nộp, pha hiện tại (`answering` | `reviewing` | `finished`)
- Lấy snapshot các câu hỏi khi bắt đầu phiên, để việc sửa bài học ở trang khác không làm lệch phiên đang làm
- Hỗ trợ tuỳ chọn "Xáo trộn thứ tự câu" (checkbox ở màn chọn bài, mặc định tắt)

## 4. Form nhập câu trả lời

- Dùng `Form.FormContainer` + `Form.TextField` (hoặc `Form.TextAreaField` nếu đã có)
- Validation bằng **yup** + `yupResolver`, schema đặt tại `schemas.ts`:
  `answer: yup.string().trim().required("Vui lòng nhập câu trả lời")`
- Tự động focus vào ô nhập khi chuyển sang câu mới
- Nhấn Enter để nộp
- Khi đang ở pha `reviewing`: khoá ô nhập (hoặc ẩn form), Enter hoặc nút bên cạnh chuyển sang câu tiếp
- Không cho nộp rỗng; hiển thị lỗi ngay dưới ô nhập

## 4b. Thoát giữa chừng

- Nút "Kết thúc sớm" trong lúc làm bài, bấm vào thì mở hộp xác nhận bằng `Modal` (`src/components/ui/modal`):
  "Bạn có chắc muốn kết thúc? Các câu chưa làm sẽ không được tính."
- Xác nhận thì chuyển sang màn tổng kết với những câu đã làm

## 5. Hiển thị kết quả (Tailwind)

- Từ đúng: màu xanh (`text-green-600`, `dark:text-green-400`)
- Từ sai: màu đỏ (`text-red-600`, `dark:text-red-400`)
- **Không chỉ dựa vào màu** (người mù màu): từ sai thêm gạch chân dạng sóng
  (`underline decoration-wavy`), và mỗi từ có thuộc tính hoặc văn bản ẩn cho trình đọc màn hình
  (`<span class="sr-only">đúng</span>` / `sai`)
- Vùng thông báo kết quả có `aria-live="polite"` để trình đọc màn hình đọc ra khi nộp
- Các từ còn thiếu hiển thị riêng, ví dụ nhãn "Từ còn thiếu:" kèm danh sách
- Chỉ dùng class Tailwind, gộp class điều kiện bằng `cn()`; không file CSS, không `style=`
- Responsive: mobile hiển thị dọc, nút bấm đủ lớn để chạm

## 6. Cấu trúc file

```
src/features/practice/
├── components/
│   ├── LessonPicker.tsx
│   ├── QuestionCard.tsx
│   ├── AnswerForm.tsx
│   ├── WordResultView.tsx      # hiển thị các từ được tô màu
│   └── SummaryView.tsx
├── hooks/usePracticeSession.ts
├── utils/compareSentences.ts
├── schemas.ts
├── types.ts
├── pages/PracticePage.tsx      (đã có, cập nhật lại)
└── index.ts
```

## 7. Test (Vitest + React Testing Library)

**`compareSentences.test.ts`** (quan trọng nhất), phủ các trường hợp:

- Trùng khớp hoàn toàn thì `isCorrect = true`
- Khác hoa thường thì vẫn đúng ("Hello World" so với "hello world")
- Khác dấu câu thì vẫn đúng ("Hello, world!" so với "hello world")
- Giữ dấu nháy đơn: "don't" khớp "don't", không khớp "dont"
- Nháy cong `’` khớp nháy thẳng `'`
- Khoảng trắng thừa không ảnh hưởng
- Sai một từ ở giữa thì chỉ từ đó đỏ, các từ khác vẫn xanh
- Thừa một từ ở giữa thì từ thừa đỏ, các từ phía sau vẫn xanh (kiểm chứng LCS)
- Thiếu một từ thì xuất hiện trong `missingWords`, `isCorrect = false`
- Hoàn toàn khác nhau; chuỗi rỗng; đáp án rỗng

**Component / hook:**

- Hiển thị câu tiếng Việt, tiến độ; nộp rỗng hiển thị lỗi
- Nộp câu đúng thì các từ có thể nhận biết là đúng (kiểm tra qua `sr-only` hoặc class)
- Nộp câu sai thì hiển thị đáp án đúng
- Đi hết các câu thì hiển thị tổng kết với số đúng/tổng chính xác
- Bài học không có câu nào bị vô hiệu hoá trong `LessonPicker`
- Hộp xác nhận "Kết thúc sớm" hoạt động đúng

## 8. Ràng buộc

- TypeScript strict, không dùng `any`
- Chỉ Tailwind, không CSS riêng, không `style=`
- Không thêm thư viện mới (không dùng thư viện diff); thuật toán LCS tự viết trong `compareSentences.ts`
- Không sửa `src/features/lessons`, `src/features/create`, và các component `ui/` có sẵn
- Mọi form dùng `Form.*`, không dùng `<input>` thuần

## Cách làm việc

1. Khảo sát nhanh: store hiện có, các component `ui/` (Form, Modal, cn), rồi tóm tắt kế hoạch trong 3-5 gạch đầu dòng
2. Làm theo thứ tự: types → `compareSentences` + test → hook → component → ghép vào `PracticePage`
3. Chạy `npm run lint` sau mỗi bước lớn; cuối cùng chạy `npm run test` và `npm run lint`, báo kết quả
4. Liệt kê các file đã tạo, sửa
5. Nếu có chỗ buộc phải khác với yêu cầu, nêu rõ lý do thay vì tự quyết định âm thầm
