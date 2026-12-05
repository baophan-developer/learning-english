---
name: setup-style-and-shared-components
description: Dùng khi được yêu cầu thiết lập style chung của dự án (token màu, font, bo góc, dark mode, cấu hình Tailwind) hoặc tạo các component dùng chung trong src/shared/components (ui/ và form/) theo design system "Sứ & Trời". BẮT BUỘC kèm test. Không dùng cho component riêng của một feature (dùng create-component) hay cho hook (dùng create-hook).
---

# Skill: Thiết lập style chung + component chung

Hai giai đoạn. Giai đoạn A (style) phải xong và được xác nhận trước khi làm Giai đoạn B.
Nếu người dùng không chỉ định rõ, làm Giai đoạn A + Đợt 1 của Giai đoạn B, rồi DỪNG và báo cáo.

## Bước 0: Đọc trước khi làm

1. `AGENTS.md` mục 2 (tech stack), 5 (phụ thuộc), 7 (quy ước).
2. `DESIGN.md` (token màu, chữ, khoảng cách, bo góc, chuyển động, thuật ngữ, quy tắc trạng thái).
3. Danh sách component và file HTML mẫu trong `design/components/` (chỉ để tham khảo hình thức).
4. `package.json`, `tailwind.config.*`, `src/app/styles/index.css`, `index.html`, `src/shared/`
   để biết cái gì ĐÃ có. Không làm lại, không ghi đè khi chưa nói rõ.
5. Phát hiện phiên bản Tailwind (`package.json`). v3 theo Bước A2. v4: cấu hình token bằng `@theme` trong CSS,
   không tạo `tailwind.config.ts`. Báo người dùng biết nhánh đang dùng.

Nếu thiếu `DESIGN.md` hoặc thiếu token cần thiết: DỪNG và hỏi, không tự bịa màu.

## Quy tắc bất biến (áp dụng cho cả hai giai đoạn)

- Style viết TRỰC TIẾP bằng class Tailwind. Cấm `@apply`, cấm tạo class CSS riêng
  (như `.btn-primary`). Chỉ `app/styles/index.css` được chứa CSS (directive, biến, `@font-face`/base).
- Cấm hard-code màu và kích thước tùy ý: không `#hex`, không `text-[#...]`, không `p-[13px]`.
  Chỉ dùng token đã khai báo. Cần giá trị chưa có: thêm token vào DESIGN.md và cấu hình, rồi mới dùng.
- Không dùng bảng màu mặc định của Tailwind (`blue-500`, `gray-200`...).
- Biến thể và trạng thái biểu diễn bằng PROPS (ví dụ `variant`, `size`), ánh xạ sang class
  bằng một `Record` trong component. Không đặt tên class riêng cho biến thể.
- Không thêm thư viện (UI kit, `clsx`, `tailwind-merge`, `class-variance-authority`, thư viện dnd,
  thư viện modal...) khi chưa được duyệt trong `AGENTS.md`.
- Chữ hiển thị bằng tiếng Việt, theo bảng thuật ngữ trong DESIGN.md. Sentence case.

---

# GIAI ĐOẠN A: Thiết lập style

## A1. Font

- Nạp Bitter, Instrument Sans, Source Code Pro qua thẻ `<link>` Google Fonts trong `index.html`,
  kèm `display=swap` và subset `vietnamese`.
- Mỗi font phải có fallback hợp lý (xem `fontFamily` ở A2).
- KIỂM TRA hiển thị dấu tiếng Việt với chuỗi: `Ắ ề ộ ữ Ử ặ Đ đ`. Nếu một font thiếu dấu,
  KHÔNG tự đổi font: dừng và báo người dùng.

## A2. Token và cấu hình Tailwind (nhánh v3)

1. Trong `src/app/styles/index.css`, khai báo toàn bộ token màu thành CSS variables dạng KÊNH RGB
   (`--primary: 0 97 148;`) cho `:root` (light) và `.dark` (dark), lấy đúng giá trị từ DESIGN.md.
   Phải đủ mọi token: primary, secondary, tertiary, error, success, background, surface-_,
   on-_, outline, outline-variant, inverse-\*...
2. Trong `tailwind.config.ts`:
    - `darkMode: 'class'`, `content` gồm `index.html` và `src/**/*.{ts,tsx}`.
    - `colors`: ánh xạ từng token sang `rgb(var(--tên) / <alpha-value>)` để dùng được `bg-primary/10`.
    - `fontFamily`: serif = Bitter, sans = Instrument Sans, mono = Source Code Pro (kèm fallback).
    - `fontSize`: các bậc trong DESIGN.md (display-md, headline-lg/md, title-lg/md, body-lg/md/sm,
      label-lg/md/sm, mono-sm), mỗi bậc gồm cỡ chữ, line-height, letter-spacing, font-weight.
    - `borderRadius`: sm 4, DEFAULT 8, md 12, lg 16, xl 24, full 9999.
    - `spacing`/`maxWidth`/`screens`: theo DESIGN.md (khung 1440px, breakpoint 1024px).
    - `transitionDuration`/`transitionTimingFunction` theo mục Motion; `boxShadow` theo mục Elevation.
3. Trong `@layer base` của `index.css`: nền `bg-background`, chữ `text-on-surface`, font mặc định sans,
   và quy tắc `prefers-reduced-motion` tắt transition/animation.

## A3. Dark mode

- Chuyển bằng class `dark` trên thẻ `<html>`. Mặc định theo hệ thống, lựa chọn người dùng được nhớ lại.
- Tạo `src/shared/hooks/useTheme.ts`: Zustand store (`light | dark | system`), lưu qua `@/shared/lib/storage`,
  áp class lên `document.documentElement`, lắng nghe `prefers-color-scheme` khi ở chế độ `system`
  (có cleanup).
- Thêm script ngắn trong `index.html` (inline, chạy trước khi React mount) để đặt class `dark`
  ngay từ đầu, tránh nháy sáng/tối khi tải trang. Script phải bọc try/catch.
- Gọi hook này một lần ở `app/providers/AppProviders.tsx`.

## A4. Tiện ích

- `src/shared/lib/cn.ts`: hàm gộp class thuần, nhận chuỗi, `false`, `null`, `undefined`,
  mảng và object điều kiện, bỏ giá trị rỗng, nối bằng khoảng trắng. KHÔNG thêm thư viện.
  (Nếu AGENTS.md đã duyệt `clsx` + `tailwind-merge`, dùng chúng thay thế.)
- Mọi component dùng `cn()` để gộp class và nhận `className` tùy chọn đặt CUỐI.

## A5. Test cho Giai đoạn A (BẮT BUỘC)

1. `cn.test.ts`: bỏ giá trị falsy, hỗ trợ mảng/object, giữ thứ tự, chuỗi rỗng khi không có gì.
2. `useTheme.test.ts` (theo skill create-hook): giá trị khởi tạo, đổi chế độ, class `dark` được thêm/bỏ
   trên `documentElement`, chế độ `system` phản ứng với `matchMedia` (mock), cleanup khi unmount,
   dữ liệu lưu trữ hỏng không làm crash.
3. `src/app/styles/tokens.test.ts` (mẫu ở `templates/tokens.test.ts.md`): đọc `index.css` và cấu hình Tailwind,
   khẳng định mọi token trong `colors` đều có biến tương ứng ở CẢ `:root` và `.dark`,
   và không có biến mồ côi. Test này giữ cho token luôn đồng bộ về sau.

## A6. Kiểm chứng Giai đoạn A

1. `npm run typecheck`, `npm run test`, `npm run build` (build phải qua để chắc cấu hình Tailwind hợp lệ).
2. Quét lỗi hard-code (kết quả phải rỗng, trừ file test và `index.css`):
    - `grep -rnE "#[0-9a-fA-F]{3,8}\b" src --include=*.tsx`
    - `grep -rnE "\[[0-9.]+(px|rem)\]" src --include=*.tsx`
3. Báo cáo, rồi CHỜ người dùng xác nhận trước khi sang Giai đoạn B (trừ khi đã được yêu cầu làm liền).

---

# GIAI ĐOẠN B: Component chung

## B1. Vị trí và phụ thuộc

- `src/shared/components/ui/`: component thuần giao diện, không biết React Hook Form.
- `src/shared/components/form/`: field bọc React Hook Form, dựng TRÊN component của `ui/`.
- `form/` được import `ui/`. `ui/` KHÔNG được import `form/`.
- `shared/` không import từ `features/` hay `app/`. Component riêng của bài tập (Hint Box, Feedback Banner,
  Draggable Chip, Blank Input, Question Navigator) KHÔNG làm ở đây, dùng skill create-component trong feature.
- Mỗi component một file `.tsx` cạnh file `.test.tsx`. Chỉ tạo thư mục riêng khi có từ 2 file con, kèm `index.ts`.
- Mỗi thư mục (`ui/`, `form/`) có `index.ts` xuất công khai các component. Nơi khác import qua `index.ts`.

## B2. Các đợt (làm theo thứ tự, mỗi lần một đợt)

| Đợt                      | Nội dung                                                                                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Nền tảng              | Button, Badge, Divider, Spinner, Chip                                                                                                               |
| 2. Ô nhập cơ bản         | Input Field, Textarea, Select, Checkbox, Radio, Switch, Number Stepper, Tag Input                                                                   |
| 3. Phản hồi              | Alert, Toast (+ cơ chế hiển thị), Empty State, Skeleton, Progress, Tooltip                                                                          |
| 4. Lớp phủ và điều hướng | Modal, Confirm Dialog, Drawer, Dropdown Menu, Popover, Tabs, Accordion                                                                              |
| 5. Bố cục                | Card, Page Header, Breadcrumb, Pagination, Sidebar Nav, Toolbar                                                                                     |
| 6. Bọc form              | Form Field, Text/Textarea/Number/Select/Checkbox Group/Radio Group/Switch/Rich Text Field, Field Array Row, Form Actions, File Upload, Autocomplete |

Thứ tự trong đợt có thể đổi nếu có phụ thuộc. Component chưa có file HTML mẫu: dựng theo token
và quy tắc trạng thái của DESIGN.md, ghi chú trong báo cáo là "tự thiết kế theo token".

## B3. Yêu cầu chung cho MỌI component

- Function component, `interface <Name>Props`, không `any`, không `React.FC`.
- Biến thể bằng props (`variant`, `size`, `tone`...) ánh xạ qua `Record`. Xem `templates/Button.tsx.md`.
- Mở rộng thuộc tính HTML gốc khi phù hợp (`ComponentPropsWithoutRef<'button'>`) và chuyển tiếp `className`, `ref`
  (dùng `forwardRef` hoặc prop `ref` tùy phiên bản React đang cài).
- Đủ trạng thái theo DESIGN.md: hover, focus-visible (vòng 2px `primary`, offset 2px), active, disabled
  (giảm độ mờ, `not-allowed`), error (viền `error` + thông báo + icon, không chỉ đổi màu).
- Hỗ trợ light và dark chỉ bằng token (không viết `dark:` lặp cho từng màu, vì token đã tự đổi theo `.dark`).
- Khu vực chạm tối thiểu 40x40px trên mobile. Nút chỉ có icon bắt buộc `aria-label` tiếng Việt.
- Chuyển động theo token (120ms state, 180ms surface), tôn trọng `prefers-reduced-motion`.
- Icon chỉ từ React Icons.
- Chữ mặc định của component (nếu có) bằng tiếng Việt, cho phép ghi đè qua props.

## B4. Lưu ý riêng theo loại (không dùng thư viện ngoài)

- **Modal, Confirm Dialog, Drawer**: ưu tiên phần tử `<dialog>` gốc (`showModal()`), vì đã có focus trap,
  Esc và lớp nền. Phải: đóng bằng Esc và bấm nền (có thể tắt), trả focus về phần tử gọi, khóa cuộn nền,
  `aria-labelledby`. Xác nhận xóa dùng mẫu "Xóa "{tên}"? Thao tác này không thể hoàn tác."
- **Tabs**: `role="tablist/tab/tabpanel"`, điều hướng bằng phím mũi tên, Home, End.
- **Dropdown Menu, Popover, Tooltip**: đóng bằng Esc và bấm ra ngoài, `aria-expanded`/`aria-haspopup`,
  tooltip hiện cả khi focus bàn phím. Khi cần định vị phức tạp, giữ đơn giản (đặt cố định theo `placement`),
  không thêm thư viện.
- **Toast**: vùng `aria-live="polite"`, tự đóng sau thời gian cấu hình, dừng khi hover/focus.
  Cơ chế hiển thị dùng Zustand store (`useToastStore`) để gọi từ bất kỳ đâu.
- **Select tùy biến và Autocomplete**: `role="combobox"/"listbox"/"option"`, điều hướng bằng phím.
  Nếu quá phức tạp, ưu tiên bản dùng `<select>` gốc và báo người dùng.
- **Field bọc RHF (form/)**: nhận `name` và `control` hoặc dùng `useFormContext`; hiển thị lỗi từ Yup bên dưới
  ô kèm `aria-invalid` và `aria-describedby`; nhãn gắn bằng `htmlFor`. Không chứa schema.
- **Textarea tự giãn, Number Stepper**: giá trị biên (min/max/step) và đầu vào không hợp lệ phải được xử lý.

## B5. Test (BẮT BUỘC, theo skill create-component)

Mỗi component có `.test.tsx` cạnh file, đủ 5 nhóm: render, biến thể props, tương tác, trạng thái đặc biệt,
truy cập được (tìm bằng role/label). Bổ sung tùy loại:

- **Tương tác bàn phím**: Tab, Enter, Space, Esc, mũi tên (Tabs, Dropdown, Modal, Select, Radio...).
- **Modal/Drawer**: mở/đóng, Esc, trả focus, `onClose` được gọi đúng.
- **Field RHF**: dùng `useForm` trong test, kiểm tra giá trị ghi vào form, lỗi hiển thị khi validate thất bại,
  `aria-invalid`.
- **Toast**: tự đóng bằng `vi.useFakeTimers()`.
- **Biến thể**: kiểm tra qua hành vi/thuộc tính (disabled, aria-\*, vai trò), KHÔNG kiểm tra tên class Tailwind,
  KHÔNG snapshot.
- Component không có hành vi (chỉ trình bày như Divider): vẫn cần test render và truy cập tối thiểu.

## B6. Kiểm chứng sau mỗi đợt

1. `npm run typecheck`
2. `npm run test` (toàn bộ, để chắc không phá test cũ)
3. `npm run build`
4. Quét hard-code như A6 bước 2.
5. Kiểm tra phụ thuộc: `shared/` không import từ `features/` hoặc `app/`, `ui/` không import `form/`.

Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh cho người dùng.

## Checklist hoàn thành

- [ ] Token đủ ở `:root` và `.dark`, `tokens.test.ts` qua
- [ ] Font nạp đủ subset vietnamese, đã kiểm tra dấu
- [ ] Không `@apply`, không class CSS riêng, không hard-code màu/kích thước
- [ ] Không thêm thư viện ngoài danh sách
- [ ] Mỗi component: biến thể bằng props, đủ trạng thái, light/dark, a11y, có test
- [ ] `ui/` không phụ thuộc `form/`, `shared/` không phụ thuộc `features/` và `app/`
- [ ] `index.ts` xuất công khai đầy đủ
- [ ] typecheck, test, build đều chạy qua

## Báo cáo cuối

Liệt kê: file đã tạo/sửa, đợt đã hoàn thành, component tự thiết kế vì thiếu HTML mẫu,
điều chưa chắc (font, hành vi phức tạp), kết quả từng lệnh kiểm chứng, và gợi ý đợt tiếp theo.
