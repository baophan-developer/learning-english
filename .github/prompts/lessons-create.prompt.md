Hãy xây dựng chức năng "Tạo câu hỏi" cho ứng dụng English Learning, gồm một store toàn cục
và giao diện quản lý bài học.
Đọc `.github/copilot-instructions.md` và `docs/ai/conventions.md` trước để nắm quy ước dự án.

## Mục tiêu

Người dùng tạo được nhiều bài học. Mỗi bài học chứa nhiều cặp câu (một câu tiếng Việt và
một câu tiếng Anh). Dữ liệu lưu trong store toàn cục để không mất khi chuyển trang
(ví dụ từ "Tạo câu hỏi" sang "Kiểm tra" rồi quay lại).

CHỈ làm phần tạo và quản lý dữ liệu. Chưa làm logic chấm điểm ở trang "Kiểm tra".

## 1. Mô hình dữ liệu

Định nghĩa trong `src/features/lessons/types.ts`:

```ts
interface SentencePair {
	id: string;
	vietnamese: string; // câu hiển thị cho người dùng
	english: string; // đáp án để kiểm tra
}

interface Lesson {
	id: string;
	title: string;
	createdAt: number; // timestamp
	pairs: SentencePair[];
}
```

- Dùng `crypto.randomUUID()` để tạo `id`

## 2. Store toàn cục

Dùng Zustand. Nếu chưa cài thì cài `zustand`. Đặt tại `src/features/lessons/store/lessonStore.ts`.

State:

- `lessons: Lesson[]`

Actions:

- `addLesson(title)`: tạo bài học mới, trả về `id` của bài vừa tạo
- `updateLessonTitle(lessonId, title)`
- `deleteLesson(lessonId)`
- `addPair(lessonId, { vietnamese, english })`
- `updatePair(lessonId, pairId, { vietnamese, english })`
- `deletePair(lessonId, pairId)`

Yêu cầu:

- Mọi cập nhật phải bất biến (immutable), không sửa trực tiếp state
- Tự động `trim()` chuỗi trước khi lưu; bỏ qua nếu sau khi trim bị rỗng
- Lưu vào `localStorage` bằng middleware `persist` (key: `english-learning-lessons`),
  để dữ liệu không mất khi tải lại trang
- Trang khác sẽ đọc dữ liệu qua store này, nên export hook `useLessonStore` và
  các selector cần thiết (ví dụ `selectLessonById`) từ `index.ts` của feature
- Component dùng selector để chỉ đăng ký phần state cần thiết, không lấy cả store

## 3. Giao diện trang "Tạo câu hỏi" (`CreatePage`)

Bố cục 2 phần:

**Phần A: Danh sách bài học**

- Form nhỏ để tạo bài học mới: một ô nhập tên bài + nút "Tạo bài học"
- Danh sách các bài học hiện có; bài đang chọn được làm nổi bật
- Mỗi bài có: tên, số lượng cặp câu, nút đổi tên, nút xoá
- Xoá bài học phải có bước xác nhận
- Trạng thái rỗng: hiển thị gợi ý "Chưa có bài học nào, hãy tạo bài học đầu tiên"

**Phần B: Chi tiết bài học đang chọn**

- Form thêm cặp câu gồm 2 ô nhập:
    - "Câu tiếng Việt"
    - "Câu tiếng Anh (đáp án)"
    - Nút "Thêm câu"
- Danh sách các cặp câu đã thêm, mỗi cặp hiển thị cả hai câu và có nút sửa, nút xoá
- Sửa trực tiếp (inline) hoặc dùng form có sẵn đều được, miễn dễ dùng
- Sau khi thêm thành công: xoá nội dung form và đưa con trỏ về ô tiếng Việt để nhập tiếp
- Trạng thái rỗng khi bài chưa có câu nào
- Khi chưa chọn bài học nào: hiển thị hướng dẫn chọn hoặc tạo bài học

## 4. Validation và trải nghiệm

- Không cho tạo bài học khi tên rỗng
- Không cho thêm cặp câu khi một trong hai ô rỗng; hiển thị thông báo lỗi ngay dưới ô tương ứng
- Hỗ trợ nhấn Enter để gửi form
- Tên bài học trùng lặp thì cảnh báo nhưng vẫn cho phép (hoặc chặn, tuỳ bạn đề xuất và giải thích)
- Responsive: trên mobile 2 phần xếp dọc, trên desktop xếp ngang
- Accessibility: mỗi ô nhập có `<label>`, nút chỉ có icon phải có `aria-label`,
  thông báo lỗi gắn với ô nhập qua `aria-describedby`

## 5. Cấu trúc file

```
src/features/lessons/
├── store/lessonStore.ts
├── types.ts
└── index.ts
src/features/create/
├── components/
│   ├── LessonList.tsx
│   ├── LessonForm.tsx
│   ├── PairForm.tsx
│   └── PairList.tsx
├── pages/CreatePage.tsx   (đã có, cập nhật lại)
└── index.ts
```

## 6. Test

Viết unit test cho store bằng Vitest (`lessonStore.test.ts`), phủ các trường hợp:

- Thêm, sửa, xoá bài học
- Thêm, sửa, xoá cặp câu
- Chuỗi rỗng hoặc chỉ có khoảng trắng bị bỏ qua
- Xoá bài học thì các cặp câu của bài đó cũng mất
- Các thao tác không làm ảnh hưởng đến bài học khác

Reset store giữa các test để test độc lập.

## 7. Ràng buộc

- TypeScript strict, không dùng `any`
- Tuân theo quy ước styling của dự án, không thêm thư viện UI khác
- Không viết logic chấm điểm hay chỉnh sửa `PracticePage`
- Không sửa `src/components/ui/` nếu chưa được yêu cầu

## Cách làm việc

1. Trước khi viết code, tóm tắt kế hoạch trong 3-5 gạch đầu dòng
2. Làm theo thứ tự: types → store → test của store → component → ghép vào `CreatePage`
3. Sau khi xong, chạy `npm run test` và `npm run lint`, rồi báo kết quả
4. Liệt kê các file đã tạo hoặc sửa
