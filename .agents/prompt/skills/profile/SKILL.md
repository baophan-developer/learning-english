# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: xây dựng hồ sơ người dùng cục bộ (tên + chức vụ): modal chào mừng bắt buộc ở lần dùng đầu tiên,
và chỉnh sửa hồ sơ bằng cách bấm vào khu vực người dùng (avatar) ở header. Làm theo đợt, mỗi đợt kết thúc bằng kiểm chứng.

# PHẠM VI

LÀM:

- Feature `profile`: kiểu dữ liệu, schema, store lưu trữ, hàm thuần, form, hộp thoại (hai chế độ), cổng hiển thị lần đầu.
- Thay khu vực người dùng ở header bằng dữ liệu hồ sơ thật, bấm vào để mở hộp thoại chỉnh sửa.
- Nối hồ sơ vào khung phân quyền (`shared/access`) qua một cầu nối ở `app/`. Phân quyền vẫn TẮT.
  KHÔNG LÀM:
- Đăng nhập/đăng xuất, nhiều người dùng, ảnh đại diện tải lên, xóa hồ sơ, đồng bộ giữa các tab, đưa hồ sơ vào tệp export template,
  hạn chế tính năng theo chức vụ, trường nghề nghiệp nhập tự do.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2, 5, 7, 8), `DESIGN.md`, các skill trong `.agents/skills/` (`create-component`, `create-hook`,
   `setup-style-and-shared-components`). Áp dụng quy trình test của chúng.
2. Ảnh `design/mockups/profile-onboarding.png` (nếu xem được ảnh). Nếu không xem được, dùng Bước 1. Bỏ qua: đường nét đứt, nhãn góc trên, nút thích/không thích,
   và toàn bộ màn hình Thư viện mờ phía sau (bản cũ: còn "Kho câu hỏi", thiếu Import/Export).
3. Code hiện có: `src/app/` (`RootLayout`, `MainLayout`, `UserMenu`, `AppProviders`, `config/appInfo.ts`, router), `src/shared/` (`Modal`, `Avatar`?,
   `Radio`/radio-card, `Toast`, `lib/storage`, `lib/id`, `access/`), `src/test/renderWithProviders`, `package.json`.
   Cái gì có rồi thì DÙNG LẠI, không làm lại, không ghi đè.
   DỪNG và báo người dùng nếu thiếu: `DESIGN.md`, token style, layout chung (có `UserMenu`), `Modal` dùng chung, `shared/lib/storage`.

# QUY TẮC BẤT BIẾN

- Chỉ dùng thư viện trong `AGENTS.md`. KHÔNG thêm thư viện.
- Form: React Hook Form + Yup + `yupResolver`. Thông báo lỗi tiếng Việt.
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, class CSS riêng, màu/kích thước tùy ý. Icon chỉ từ React Icons.
  Không `any`. Chữ giao diện tiếng Việt, sentence case.
- Phụ thuộc: app -> features -> shared. `features/profile` chỉ import `shared`. `app/` import `profile` qua `features/profile/index.ts`.
  `shared/` KHÔNG import `features/profile` (vì vậy cầu nối sang `shared/access` nằm ở `app/`). Các feature khác không import `profile`.
- Logic (chuẩn hóa tên, lấy chữ viết tắt, kiểm tra dữ liệu đã lưu) là hàm THUẦN, có test riêng.
- Storage qua `@/shared/lib/storage`, id qua `@/shared/lib/id`. Tên người dùng chỉ hiển thị dạng văn bản (React tự escape), KHÔNG render HTML.
- Dữ liệu đọc từ storage là dữ liệu KHÔNG TIN CẬY (có thể bị sửa tay/hỏng): kiểm tra bằng schema, sai thì coi như chưa có hồ sơ, KHÔNG crash.

# BƯỚC 1: MÔ TẢ GIAO DIỆN

Dùng token của DESIGN.md, KHÔNG sao chép số pixel trong ảnh.

## 1.1 Modal chào mừng (lần đầu, từ mockup)

Căn giữa, có lớp nền mờ, bo góc lớn, KHÔNG có nút đóng.

- Đầu modal: ô vuông bo góc nền xanh nhạt chứa icon người kèm dấu cộng (`FiUserPlus`); bên phải là tiêu đề serif "Chào mừng đến với Học Liệu Studio"
  (`aria-labelledby`) và mô tả nhỏ "Nhập tên hiển thị và chọn chức vụ của bạn để cá nhân hóa không gian làm việc." (`aria-describedby`).
- Trường "Tên người dùng" + dấu sao đỏ bắt buộc (dấu sao `aria-hidden`; trường có `aria-required`), ô nhập placeholder "Ví dụ: Minh Thư, Nguyễn Văn An…",
  `autoComplete="name"`. Lỗi hiển thị dưới ô, `aria-invalid`, `aria-describedby`.
- Nhóm "Chọn chức vụ của bạn": hai thẻ chọn cạnh nhau (xếp dọc trên mobile), là radio thật (`role="radiogroup"`, điều hướng bằng mũi tên):
    - "Giáo viên" — icon mũ tốt nghiệp — "Soạn giáo án, tạo template bài tập và quản lý kho học liệu."
    - "Học viên" — icon sách mở — "Xem kiến thức bài học và làm bài tập thực hành tương tác."
      Thẻ đang chọn: viền `primary` dày hơn, nền xanh rất nhạt, dấu tích trong vòng tròn ở góc phải trên. Thẻ chưa chọn: viền mảnh, vòng tròn rỗng ở góc.
      Mặc định chọn "Giáo viên" (theo mockup). Toàn thẻ bấm được; focus nhìn thấy rõ.
- Đường kẻ ngang, rồi nút chính căn phải "Bắt đầu sử dụng" kèm mũi tên (`FiArrowRight`), là nút submit của form.

## 1.2 Modal chỉnh sửa hồ sơ (tự thiết kế theo cùng kiểu, mockup chưa có)

Dùng CHUNG một `ProfileForm` với modal lần đầu, khác ở khung ngoài:

- Tiêu đề "Hồ sơ của bạn"; mô tả "Cập nhật tên hiển thị và chức vụ của bạn."; icon đầu modal đổi thành `FiUser`.
- Có nút đóng `FiX` (`aria-label="Đóng"`). Esc, bấm nền, nút X và nút "Hủy" đều đóng và HỦY thay đổi (không hỏi xác nhận).
- Chân modal: nút phụ "Hủy", nút chính "Lưu thay đổi". Nút chính chỉ hoạt động khi có thay đổi (so với hồ sơ đang lưu); chưa thay đổi thì vô hiệu hóa.
- Form khởi tạo bằng hồ sơ hiện có.

## 1.3 Khu vực người dùng ở header (`UserMenu`)

- Là MỘT nút (`<button type="button">`) bao gồm: avatar tròn nền `primary` chữ trắng hiện chữ viết tắt; bên phải là tên (đậm, cắt bớt nếu dài) và dòng phụ là
  nhãn chức vụ ("Giáo viên"/"Học viên"). Bấm mở modal chỉnh sửa.
- Tên truy cập: "Chỉnh sửa hồ sơ: {tên}, {chức vụ}"; `aria-haspopup="dialog"`.
- Chưa có hồ sơ (trạng thái thoáng qua hoặc dữ liệu hỏng): avatar "?", tên "Người dùng mới", dòng phụ "Chưa chọn chức vụ" (đúng mockup). Bấm vào cũng mở modal.
- Mobile (< 1024px): chỉ còn avatar (tên và chức vụ ẩn khỏi mắt nhưng vẫn nằm trong tên truy cập). Vùng chạm tối thiểu 40px.
- Hover/focus: nền nhẹ theo token, vòng focus theo DESIGN.md.

# BƯỚC 2: QUYẾT ĐỊNH ĐÃ CHỐT

(Người dùng sửa nếu muốn khác. Agent không tự đổi, cần đổi thì hỏi.)
| # | Nội dung | Quyết định |
|---|---|---|
| 1 | "Nghề nghiệp" | Là "Chức vụ", gồm 2 giá trị `'teacher' \| 'student'`. Không có ô nhập tự do |
| 2 | Mô hình | `UserProfile = { id, name, role, createdAt, updatedAt }` (id và thời gian là chuỗi, id sinh bằng `shared/lib/id`, thời gian ISO). `id` giữ nguyên khi sửa |
| 3 | Lần đầu | Modal BẮT BUỘC: không đóng bằng Esc/bấm nền, không có nút X, không có "Hủy". Hiện khi chưa có hồ sơ hợp lệ, trên MỌI route |
| 4 | Giá trị mặc định | Chức vụ mặc định "Giáo viên"; tên để trống |
| 5 | Quy tắc tên | Bắt buộc; chuẩn hóa khi gửi form: NFC, bỏ khoảng trắng đầu cuối, gộp khoảng trắng liên tiếp thành một; độ dài sau chuẩn hóa 1–50 ký tự. Không kiểm tra trùng tên. Không chặn ký tự đặc biệt (chỉ hiển thị dạng văn bản) nhưng loại bỏ ký tự điều khiển |
| 6 | Thời điểm chuẩn hóa | CHỈ khi blur và khi gửi form. TUYỆT ĐỐI không chuẩn hóa/cắt khoảng trắng mỗi lần gõ (làm hỏng gõ tiếng Việt kiểu Telex/VNI và việc gõ khoảng trắng giữa các từ). Không thêm xử lý phím Enter riêng, dùng gửi form gốc |
| 7 | Hiển thị lỗi | Chỉ sau khi người dùng rời ô hoặc bấm nút. Không báo lỗi ngay khi mở modal |
| 8 | Chữ viết tắt avatar | Chữ cái đầu của từ đầu và từ cuối (viết hoa); một từ thì chỉ chữ cái đầu; rỗng thì "?". Tách theo điểm mã Unicode (không cắt đôi ký tự), ví dụ "Minh Thư" -> "MT", "Nguyễn Văn An" -> "NA", "đức" -> "Đ" |
| 9 | Chức vụ và quyền | Chưa ảnh hưởng gì: KHÔNG ẩn/khóa tính năng theo chức vụ. Chỉ hiển thị, và nối vào `shared/access` (mục 5.3). Cờ `ACCESS_CONTROL_ENABLED` vẫn `false` |
| 10 | Lưu trữ | `useProfileStore` (Zustand + persist qua `shared/lib/storage`), có `version` và `migrate` rỗng để mở rộng. Một hồ sơ duy nhất |
| 11 | Ghi storage thất bại | Hồ sơ vẫn dùng được trong phiên (bộ nhớ), hiển thị Toast "Không thể lưu hồ sơ. Bạn sẽ được hỏi lại ở lần mở sau." Không crash, không vòng lặp hiện modal |
| 12 | Phản hồi | Lần đầu: đóng modal, Toast "Xin chào, {tên}!", focus về `<main>`. Sửa: đóng modal, Toast "Đã cập nhật hồ sơ", focus về nút avatar ở header |
| 13 | Thuật ngữ | "Chức vụ" (theo mockup) ở mọi nơi. Cập nhật bảng thuật ngữ trong `DESIGN.md`: Giáo viên, Học viên, Hồ sơ |
| 14 | Dữ liệu tạm cũ | Xóa người dùng tạm "Minh Thư / Giáo viên" trong `app/config/appInfo.ts` và mọi nơi dùng nó; cập nhật test cũ |
| 15 | Nhiều tab | Không đồng bộ. Lần ghi sau cùng thắng (ghi chú trong báo cáo) |

# BƯỚC 3: DỮ LIỆU VÀ HÀM THUẦN

- `profile/types.ts`: `UserRole`, `UserProfile`. `profile/constants.ts`: `NAME_MAX_LENGTH = 50`, `DEFAULT_ROLE = 'teacher'`,
  `ROLE_OPTIONS` (với mỗi chức vụ: giá trị, nhãn, mô tả theo mockup, icon).
- `profile/schema.ts` (Yup): `name` bắt buộc, dùng `transform` để chuẩn hóa (hàm `normalizeName`), sau đó kiểm tra 1–50; `role` thuộc `ROLE_OPTIONS`.
  Thông báo: "Vui lòng nhập tên người dùng", "Tên tối đa 50 ký tự", "Vui lòng chọn chức vụ". Schema đầy đủ của `UserProfile` (để kiểm tra dữ liệu đọc từ storage) tách riêng với schema form.
- `profile/lib/normalizeName.ts`: NFC, loại ký tự điều khiển, gộp khoảng trắng, trim. Hàm thuần.
- `shared/lib/getInitials.ts` (dùng chung vì `Avatar` là component chung): theo quyết định #8, dùng `Array.from` để tách điểm mã.
- `shared/components/ui/Avatar.tsx`: props `initials`, `size?`, `label?`; hình tròn nền `primary` chữ `on-primary`, `aria-hidden` khi đã có tên truy cập ở nút cha. Có test.
- `useProfileStore`: state `{ profile: UserProfile | null, hasHydrated }`; hành động `saveProfile(input)` (tạo mới hoặc cập nhật, giữ `id` và `createdAt`, đặt `updatedAt`).
  Khi đọc lại từ storage (`merge`/`migrate`): kiểm tra bằng schema; sai thì `profile = null`. Trả kết quả `{ ok: true } | { ok: false }` khi ghi lỗi nhưng vẫn giữ hồ sơ trong bộ nhớ (quyết định #11).
  Cung cấp cách biết đã nạp xong (`hasHydrated`): storage nạp bất đồng bộ thì KHÔNG được hiện modal chào mừng cho người dùng cũ trước khi nạp xong (tránh nhấp nháy).
- `useProfile()`: trả `{ profile, isReady, initials, roleLabel, saveProfile }` (chọn lát cắt bằng selector, không lấy cả store).

# BƯỚC 4: HÀNH VI

## 4.1 Cổng lần đầu (`ProfileGate`)

- Đặt trong `RootLayout` (hoặc `AppProviders`, tùy cấu trúc hiện có), bao quanh toàn bộ ứng dụng. Chưa nạp xong (`!isReady`): không hiện modal.
- Nạp xong và `profile === null`: hiện modal chào mừng (chế độ `onboarding`). Có hồ sơ: không hiện gì.
- Đang hiện modal: phần còn lại của trang không thao tác được (dùng `<dialog>`/`Modal` dùng chung với `dismissible={false}`;
  nếu `Modal` chưa có tùy chọn này thì BỔ SUNG vào chính component đó, kèm test: chặn Esc (sự kiện `cancel`), chặn bấm nền, ẩn nút X).
- Focus ban đầu vào ô "Tên người dùng". Focus bị giữ trong modal.
- Bấm "Bắt đầu sử dụng" khi hợp lệ: gọi `saveProfile`, đóng modal, Toast, focus về `<main>`. Không hợp lệ: hiển thị lỗi, đưa focus vào ô lỗi đầu tiên.
- Nút "Bắt đầu sử dụng" vô hiệu và `aria-busy` trong lúc đang lưu (thường tức thì).

## 4.2 Chỉnh sửa từ header

- Bấm `UserMenu`: mở modal chế độ `edit`, form khởi tạo từ hồ sơ hiện tại. Mỗi lần mở là một form mới (đóng rồi mở lại không giữ nội dung đã hủy).
- "Lưu thay đổi": hợp lệ thì lưu, đóng, Toast, trả focus về nút avatar. Header cập nhật ngay (tên, chức vụ, chữ viết tắt) không cần tải lại.
- Đóng bằng Esc/nền/X/"Hủy": bỏ thay đổi, trả focus về nút avatar.
- Chưa có hồ sơ mà người dùng mở được modal này (trạng thái thoáng qua): chạy ở chế độ `onboarding`.
- Mở modal chỉnh sửa trong lúc có modal khác (ví dụ Import) là không thể vì modal khác đang chặn tương tác; không cần xử lý riêng.

## 4.3 Form dùng chung (`ProfileForm`)

- React Hook Form + `yupResolver(profileFormSchema)`, `mode: 'onTouched'` (hoặc tương đương với quyết định #7).
- Nhóm chức vụ dùng thẻ chọn dạng radio của `shared` (`RadioCard`, nếu chưa có thì tạo ở `shared/components/ui`/`form`, có test). Props của form:
  `defaultValues`, `onSubmit`, `submitLabel`, `onCancel?`, `submitDisabled?`.
- Giá trị gửi đi đã được chuẩn hóa. Hiển thị lại tên đã chuẩn hóa vào ô sau khi blur.

# BƯỚC 5: CẤU TRÚC FILE (đối chiếu với cấu trúc đang có)

```
src/features/profile/
├── index.ts                      # xuất: ProfileGate, ProfileDialog, useProfile, ROLE_OPTIONS, kiểu UserProfile/UserRole
├── types.ts, constants.ts, schema.ts
├── store/useProfileStore.ts
├── lib/normalizeName.ts
├── hooks/useProfile.ts, useProfileForm.ts
└── components/ProfileForm.tsx, ProfileDialog.tsx (mode: 'onboarding' | 'edit'), ProfileGate.tsx   (+ test cạnh từng file)
src/shared/lib/getInitials.ts
src/shared/components/ui/Avatar.tsx           # và RadioCard nếu chưa có
src/app/layouts/components/UserMenu.tsx       # dùng useProfile + ProfileDialog (edit)
src/app/providers/ProfileAccessBridge.tsx     # đồng bộ hồ sơ -> useAccessStore
```

## 5.3 Cầu nối phân quyền (`ProfileAccessBridge`)

Component không giao diện, đặt trong `AppProviders`: khi hồ sơ thay đổi gọi `useAccessStore.setUser(...)`:
`{ id: profile.id, name: profile.name, roles: [profile.role], permissions: [] }`; chưa có hồ sơ thì `null`.
Hiện tại không có tác dụng quan sát được (cờ phân quyền tắt). Có test xác nhận đồng bộ đúng và dọn dẹp khi unmount. Nếu kiểu `Role` trong `shared/access/types.ts`
chưa gồm `'teacher' | 'student'` thì bổ sung (không đổi hành vi `can()`).

Thay đổi ngoài `profile` (có test kèm theo):

- `app/config/appInfo.ts`: bỏ người dùng tạm; `UserMenu`, `MobileNavDrawer` (nếu có hiển thị người dùng) và test cũ cập nhật.
- `src/test/renderWithProviders`: tự gieo (seed) MỘT hồ sơ mặc định vào `useProfileStore` để các test hiện có không bị modal chào mừng chặn; có tùy chọn `profile: null` để test cổng lần đầu.
  Mọi test hiện có phải còn chạy qua.
- `DESIGN.md`: bảng thuật ngữ và mô tả khu vực người dùng ở header; `AGENTS.md`: thêm feature `profile` vào mục kiến trúc và ghi chú cầu nối ở `app/`.
  Component chung còn thiếu (Modal có `dismissible`, Avatar, RadioCard, Toast, Form Field, Input Field, Button) tạo/bổ sung ở `shared/components` theo skill
  `setup-style-and-shared-components`, có test; liệt kê trong báo cáo.

# BƯỚC 6: TRUY CẬP VÀ TRƯỜNG HỢP BIÊN

- Modal bắt buộc vẫn phải truy cập được: `role="dialog"` + `aria-modal`, có tiêu đề và mô tả, focus vào ô tên, không có "bẫy" không lối thoát (có nút submit rõ ràng).
- Thẻ chức vụ thao tác được bằng bàn phím (mũi tên, Space); trạng thái chọn có chữ/`aria-checked`, không chỉ dựa vào màu.
- Lỗi được thông báo (`role="alert"` hoặc `aria-describedby` + `aria-live`).
- Tôn trọng `prefers-reduced-motion` khi mở/đóng modal.
- Biên: tên toàn khoảng trắng; tên rất dài (cắt bớt có dấu "…" ở header, `title` hoặc tên truy cập đầy đủ); tên chứa `<script>` (hiển thị nguyên văn như văn bản);
  tên chứa emoji hoặc ký tự phân rã; dữ liệu storage hỏng/thiếu trường/chức vụ lạ (coi như chưa có hồ sơ); storage không dùng được (chế độ riêng tư/đầy);
  tải lại trang khi đang mở modal chỉnh sửa (thay đổi chưa lưu bị mất, chấp nhận).

# BƯỚC 7: CÁC ĐỢT LÀM VIỆC

| Đợt           | Nội dung                                                                                                                                                                                              | Kết thúc khi                                                           |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1. Nền tảng   | Kiểu, hằng, schema, `normalizeName`, `getInitials`, `Avatar`, `useProfileStore` (persist, kiểm tra dữ liệu đọc lại, `hasHydrated`), `useProfile`, seed trong `renderWithProviders`, bỏ người dùng tạm | Test hàm thuần/store/hook qua, test hiện có vẫn qua, build qua         |
| 2. Giao diện  | `RadioCard`, `ProfileForm`, `ProfileDialog` (2 chế độ), `Modal` có `dismissible`, `ProfileGate`, `UserMenu` thật, `ProfileAccessBridge`                                                               | Dùng được trọn vòng: lần đầu -> header hiển thị -> bấm sửa -> cập nhật |
| 3. Hoàn thiện | Rà truy cập, responsive, trường hợp biên (Bước 6), cập nhật `DESIGN.md`/`AGENTS.md`, dọn mã                                                                                                           | Toàn bộ kiểm chứng ở Bước 9 qua                                        |

Làm tuần tự. Mỗi đợt chạy kiểm chứng (Bước 9) trước khi sang đợt sau.

# BƯỚC 8: TEST (BẮT BUỘC, theo skill create-component và create-hook)

Vitest + React Testing Library + user-event. Không snapshot, không kiểm tra tên class Tailwind. Tên test mô tả hành vi bằng tiếng Việt. Tìm phần tử bằng role/label.
Render qua `renderWithProviders`; reset mọi store trước mỗi test.

1. `normalizeName`: gộp khoảng trắng, trim, NFC so với NFD (cùng kết quả), loại ký tự điều khiển, rỗng. `getInitials`: các ví dụ ở quyết định #8, một từ, rỗng/khoảng trắng,
   emoji, nhiều khoảng trắng, chữ "Đ".
2. Schema: tên rỗng/toàn khoảng trắng, 50 ký tự (qua), 51 ký tự (lỗi), chức vụ lạ, thông báo tiếng Việt đúng.
3. Store: lưu mới (có `id`, `createdAt`, `updatedAt`), sửa giữ `id` và `createdAt`, persist rồi đọc lại, dữ liệu hỏng/thiếu trường/chức vụ lạ -> `profile = null`, lỗi ghi -> vẫn có hồ sơ trong bộ nhớ và trả `ok: false`.
   `hasHydrated`: không hiện cổng lần đầu trước khi nạp xong (nếu storage bất đồng bộ; nếu đồng bộ thì nêu rõ trong báo cáo vì sao không cần).
4. `ProfileForm`: hiển thị ban đầu (chức vụ mặc định "Giáo viên", ô tên trống, không có lỗi); gõ tên có khoảng trắng giữa các từ KHÔNG bị nuốt; lỗi chỉ hiện sau blur/gửi;
   gửi tên hợp lệ trả giá trị đã chuẩn hóa; chọn "Học viên" bằng chuột và bằng bàn phím (mũi tên); focus chuyển tới ô lỗi đầu tiên khi gửi không hợp lệ.
5. `ProfileGate` + `ProfileDialog` (onboarding): chưa có hồ sơ thì hiện modal (có tiêu đề, mô tả, không có nút đóng); Esc và bấm nền KHÔNG đóng; gửi hợp lệ thì lưu, đóng,
   Toast "Xin chào, {tên}!"; có hồ sơ thì không hiện; focus ban đầu ở ô tên.
6. `UserMenu` + `ProfileDialog` (edit): hiển thị tên/chức vụ/chữ viết tắt từ hồ sơ; chưa có hồ sơ hiển thị "?", "Người dùng mới", "Chưa chọn chức vụ"; bấm mở modal chỉnh sửa với dữ liệu hiện tại;
   "Lưu thay đổi" vô hiệu khi chưa đổi; đổi tên rồi lưu -> header cập nhật ngay, Toast "Đã cập nhật hồ sơ", focus về nút avatar; "Hủy"/Esc/X/bấm nền -> bỏ thay đổi, mở lại thấy dữ liệu gốc, focus về nút avatar.
7. `ProfileAccessBridge`: đồng bộ `useAccessStore` khi lưu/sửa, `null` khi chưa có hồ sơ; cờ phân quyền vẫn tắt nên `can()` vẫn cho qua.
8. Không có hành vi nào bị chặn theo chức vụ: với hồ sơ "Học viên", màn hình soạn template vẫn truy cập được.
9. Các test hiện có (layout, thư viện, kho template, thực hành, soạn template) vẫn qua nhờ seed hồ sơ mặc định.
   Hành vi không test được trong jsdom (cắt chữ bằng CSS, bẫy focus thật của `<dialog>`): ghi rõ trong báo cáo và nêu cách kiểm tra thủ công, không bỏ qua im lặng.

# BƯỚC 9: KIỂM CHỨNG SAU MỖI ĐỢT

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build` (dùng lệnh của trình quản lý gói đang dùng).
2. Quét (kết quả phải rỗng, trừ file test): `<Route[ >/]|<Routes|createRoutesFromElements`, `#hex` và `[Npx]` tùy ý trong `.tsx`, `any` mới, `localStorage` gọi trực tiếp,
   `dangerouslySetInnerHTML`, chuỗi người dùng tạm cũ ("Minh Thư") còn sót ngoài test/dữ liệu mẫu.
3. Phụ thuộc: `shared` không import `features`/`app`; `profile` chỉ import `shared`; chỉ `app/` import `profile`, qua `index.ts`; không feature nào khác import `profile`.
4. Hướng dẫn người dùng kiểm tra bằng mắt: so với mockup (xóa dữ liệu trình duyệt để thấy modal chào mừng; icon, hai thẻ chức vụ, nút), nhập tên tiếng Việt có dấu bằng bộ gõ Telex/VNI,
   tải lại trang (không hiện lại modal), bấm avatar để sửa, thu nhỏ về mobile (chỉ còn avatar), đổi sáng/tối, thao tác chỉ bằng bàn phím.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI MỖI ĐỢT

1. Đợt đã hoàn thành và những gì còn lại.
2. File đã tạo/sửa, và nội dung đã cập nhật trong `AGENTS.md`, `DESIGN.md`.
3. Component chung tạo thêm hoặc bổ sung (ví dụ `Modal dismissible`).
4. Kết quả từng lệnh kiểm chứng.
5. Điểm khác mockup hoặc khác bảng ở Bước 2 (nếu có), kèm lý do. Nêu rõ modal chỉnh sửa là tự thiết kế vì mockup chưa có.
6. Rủi ro và điều chưa chắc (storage không dùng được, nhiều tab, hành vi jsdom).
7. Việc tiếp theo đề xuất.
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
