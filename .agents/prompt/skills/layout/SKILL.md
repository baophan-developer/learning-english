# VAI TRÒ

Bạn là kỹ sư frontend. Nhiệm vụ: dựng LAYOUT DÙNG CHUNG cho toàn bộ app, kèm trang loading,
xử lý lỗi, và khung phân quyền (hiện tại tắt, chỉ để sẵn để mở rộng sau).
Dừng sau khi xong và báo cáo. Không làm nội dung riêng của từng màn hình.

# BƯỚC 0: ĐỌC TRƯỚC KHI LÀM

1. `AGENTS.md` (mục 2, 5, 7), `DESIGN.md`, skill `create-component` và `create-hook` trong `.agents/skills/`.
2. Ảnh mẫu giao diện: `design/mockups/main-layout.png` (nếu xem được ảnh). Nếu không xem được,
   dùng phần "MÔ TẢ LAYOUT" bên dưới. Các đường nét đứt màu tím và nút thích/không thích trong ảnh
   là chú thích của công cụ thiết kế, BỎ QUA.
3. `package.json`, `src/app/`, `src/shared/`, `src/test/` để biết cái gì ĐÃ có. Không làm lại, không ghi đè.
   Nếu thiếu `DESIGN.md` hoặc chưa có token style: DỪNG và báo, đề nghị chạy skill
   `setup-style-and-shared-components` trước.

# QUY TẮC BẤT BIẾN

- Định tuyến dùng React Router theo kiểu DATA ROUTER bằng ĐỐI TƯỢNG route:
  `createBrowserRouter(routeObjects)` + `<RouterProvider>`.
  CẤM dùng component `<Route>`, `<Routes>`, `createRoutesFromElements`, `<BrowserRouter>` bọc `<Routes>`.
  Vẫn được dùng `Link`, `NavLink`, `Outlet`, `Navigate`, `ScrollRestoration` và các hook của router.
- Không thêm thư viện ngoài danh sách (không `react-error-boundary`, không thư viện UI/progress/head...).
  Cần error boundary ngoài router thì viết class component.
- Style bằng Tailwind trực tiếp với token của DESIGN.md. Cấm `@apply`, cấm class CSS riêng,
  cấm hard-code màu/kích thước tùy ý. Icon chỉ từ React Icons. Chữ giao diện tiếng Việt.
- Không dùng `any`. Chiều phụ thuộc: app -> features -> shared. `shared/` không import `features/` hay `app/`.
- Đường dẫn route lấy từ `ROUTES` trong `app/router/routes.ts`, không hard-code chuỗi.
- Tên thương hiệu, tagline, phiên bản, link chân trang đặt trong `app/config/appInfo.ts`, không rải trong component.

# BƯỚC 1: KIỂM TRA PHIÊN BẢN VÀ TÀI LIỆU

1. Xem phiên bản `react-router-dom` trong `package.json` (cần >= 6.4 để có data router).
   Nếu thấp hơn hoặc là v7, đối chiếu tài liệu chính thức của ĐÚNG phiên bản đó trước khi viết
   (nguồn import, cách dùng `lazy`, `HydrateFallback`, `errorElement`/`ErrorBoundary`).
2. Không chép code từ trí nhớ nếu chưa đối chiếu. Không tra được tài liệu thì hỏi người dùng.
3. Ghi các phát hiện ngắn gọn vào báo cáo cuối.

# QUYẾT ĐỊNH ĐÃ CHỐT (người dùng sửa nếu cần)

- Trang chủ `/` chuyển hướng tới `/library`.
- Điều hướng chính hiển thị 2 mục: "Khởi tạo template" (-> `/templates/new`) và "Thư viện bài học" (-> `/library`).
  Mục "Kho câu hỏi" trong ảnh mẫu CHƯA có tính năng nên KHÔNG tạo. Thêm sau chỉ cần thêm một route có `handle.nav`.
- Danh sách template (`/templates`) là route có thật nhưng chưa nằm trên thanh điều hướng.
- Dùng `createBrowserRouter` với `basename: import.meta.env.BASE_URL`. (Nếu triển khai lên host tĩnh không có
  cấu hình fallback, người dùng sẽ cần `createHashRouter`. Ghi chú điều này trong báo cáo, không tự đổi.)
- Phân quyền: TẮT. Mọi người đều truy cập được mọi route. Chỉ dựng khung.

# MÔ TẢ LAYOUT (từ ảnh mẫu)

Khung chung gồm Header + vùng nội dung + Footer. KHÔNG có sidebar. Toàn trang cao tối thiểu bằng màn hình,
footer luôn nằm dưới cùng, vùng nội dung giãn ra (flex-1).

Header (viền dưới mảnh, nền surface-container-lowest):

- Bên trái: biểu tượng sách trong ô bo góc nền `primary`, cạnh đó tên "Học Liệu Studio" (font serif Bitter)
  và dòng phụ nhỏ "Không gian soạn bài tập". Bấm vào logo về trang chủ.
- Sau một vạch ngăn dọc: các mục điều hướng dạng viên thuốc. Mục đang chọn nền xanh nhạt (secondary-container),
  chữ `primary`. Mục thường chỉ là chữ, hover đổi nền nhẹ.
- Bên phải: nút chuyển giao diện sáng/tối (icon + chữ "Tối" hoặc "Sáng", theo `useTheme` nếu đã có),
  vạch ngăn, rồi khu vực người dùng: avatar tròn hiện chữ viết tắt (nền `primary`, chữ trắng),
  cạnh đó tên (ví dụ "Minh Thư") và dòng phụ vai trò (ví dụ "Giáo viên").
  Hiện chưa có đăng nhập nên dùng dữ liệu hiển thị tạm trong `appInfo.ts`, đánh dấu rõ là tạm.
- Mobile (< 1024px): điều hướng thu vào nút menu, mở bằng Drawer. Khu vực người dùng gọn lại chỉ còn avatar.

Vùng nội dung: khung tối đa 1440px căn giữa, lề ngang 24px. Phần tiêu đề trang (tiêu đề serif lớn, mô tả,
các nút hành động bên phải) do TỪNG MÀN HÌNH tự render bằng component PageHeader trong `shared/components/ui/`
(nếu chưa có thì tạo bản tối thiểu). Layout KHÔNG tự render tiêu đề trang.

Footer (viền trên mảnh, chữ nhỏ, màu on-surface-variant):

- Trái: "Học Liệu Studio · Phiên bản {version} · Nền tảng soạn thảo giáo án và template bài tập".
- Phải: các liên kết "Hướng dẫn sử dụng", "Điều khoản", "Liên hệ hỗ trợ".
  Chưa có trang tương ứng: cấu hình trong `appInfo.ts` với `to` tùy chọn; mục chưa có `to` hiển thị dạng
  chữ không bấm được (không tạo trang giả, không dùng `href="#"`).
- Mobile: xếp dọc, căn giữa.

Truy cập được (a11y): có liên kết "Bỏ qua điều hướng" đưa focus tới `<main id="main-content" tabIndex={-1}>`,
dùng thẻ `header`, `nav` (có `aria-label`), `main`, `footer`; mục đang chọn có `aria-current="page"`.
Khi đổi trang, đưa focus về `main` và cuộn lên đầu (dùng `ScrollRestoration`).

# BƯỚC 2: CẤU TRÚC FILE

```
src/app/
├── config/appInfo.ts              # tên, tagline, phiên bản, link footer, người dùng hiển thị tạm
├── layouts/
│   ├── RootLayout.tsx             # gốc của mọi route: thanh tiến trình, ScrollRestoration, đặt document.title
│   ├── MainLayout.tsx             # Header + <Outlet/> + Footer
│   └── components/
│       ├── AppHeader.tsx
│       ├── MainNav.tsx            # dựng từ cấu hình route, lọc theo quyền
│       ├── MobileNavDrawer.tsx
│       ├── UserMenu.tsx           # avatar + tên + vai trò (khung, chưa có đăng xuất)
│       ├── ThemeToggle.tsx
│       ├── AppFooter.tsx
│       └── SkipLink.tsx
├── router/
│   ├── routes.ts                  # (đã có) hằng số đường dẫn
│   ├── types.ts                   # RouteHandle { title, nav?, access? } + type guard isRouteHandle
│   ├── appRoutes.tsx              # xuất `appRoutes: RouteObject[]` (tách khỏi việc tạo router để test dùng lại)
│   ├── index.tsx                  # createBrowserRouter(appRoutes, { basename })
│   └── withAccess.ts              # helper gắn quyền cho một route object
├── pages/                         # NGOẠI LỆ: chỉ chứa trang cấp ứng dụng, không phải màn hình tính năng
│   ├── NotFoundPage.tsx           # (đặt ở app/router/NotFoundPage.tsx nếu đã có sẵn theo cấu trúc cũ)
│   ├── ForbiddenPage.tsx
│   └── RouteErrorPage.tsx
├── providers/
│   ├── AppProviders.tsx           # (đã có) thêm AppErrorBoundary
│   └── AppErrorBoundary.tsx       # class component, bắt lỗi NGOÀI router
src/shared/
├── components/ui/
│   ├── PageLoader.tsx             # toàn trang, role="status"
│   ├── NavigationProgress.tsx     # thanh tiến trình mảnh ở đỉnh trang
│   └── PageHeader.tsx             # (nếu chưa có)
├── hooks/useDocumentTitle.ts
└── access/                        # khung phân quyền, KHÔNG phụ thuộc feature
    ├── types.ts                   # Role, Permission, AccessRule, CurrentUser
    ├── config.ts                  # ACCESS_CONTROL_ENABLED = false
    ├── can.ts                     # hàm thuần: can(user, rule)
    ├── useAccessStore.ts          # Zustand: người dùng hiện tại (mặc định null hoặc stub)
    ├── useAccess.ts               # { enabled, user, can, hasRole }
    ├── AccessGate.tsx             # ẩn/hiện phần giao diện theo quyền
    └── index.ts
```

Lưu ý thư mục `src/app/pages/`: AGENTS.md cấm `src/pages/` ở cấp `src`, nhưng thư mục này nằm trong `app/`
và chỉ chứa trang hệ thống (404, 403, lỗi). Nếu muốn tránh hoàn toàn từ "pages", đặt các file này
trong `app/router/` hoặc `app/errors/`. Hãy chọn một cách, ghi lý do và cập nhật `AGENTS.md` cho khớp.

# BƯỚC 3: ĐỊNH TUYẾN

`appRoutes.tsx` xuất mảng đối tượng `RouteObject[]`, cấu trúc:

1. Route gốc: `Component`/`element` = `RootLayout`, kèm `HydrateFallback` = `PageLoader` (cho lần tải đầu),
   và `errorElement` = trang lỗi cấp ứng dụng (dùng khi chính layout hỏng, không phụ thuộc layout).
2. Con của gốc: route bố cục `MainLayout`.
3. Con của `MainLayout`: một route KHÔNG có `path` (pathless) mang `errorElement` = `RouteErrorPage`,
   để khi một màn hình lỗi thì Header/Footer vẫn còn. Các màn hình nằm trong route này:
    - index: chuyển hướng `/` -> `/library` (dùng `loader` trả `redirect(...)`).
    - `library`, `templates`, `templates/new`, `templates/:id/edit`, `practice/:templateId`.
    - `*`: trang 404 (`NotFoundPage`).
4. Mọi màn hình tính năng nạp lười bằng thuộc tính `lazy` của route (tách bundle theo màn hình), import qua
   public API `features/<tên>/index.ts`. Nếu feature chưa có trang thật: dùng trang giữ chỗ tối thiểu hiển
   thị tiêu đề, KHÔNG bịa nội dung.
5. Mỗi route khai báo `handle: RouteHandle` gồm: `title` (tiếng Việt, dùng cho `document.title` và nhãn nav),
   `nav?` ({ label, icon, order } nếu muốn hiện trên thanh điều hướng), `access?` (xem Bước 5).
   `MainNav` được DỰNG TỪ `handle.nav` của cấu hình, không hard-code danh sách mục.
6. `useMatches()` trả `handle` kiểu không chắc chắn: đọc qua type guard `isRouteHandle`, không ép kiểu bằng `as any`.

# BƯỚC 4: LOADING VÀ LỖI

## Loading

- `NavigationProgress`: thanh mảnh ở đỉnh trang, hiện khi `useNavigation().state !== 'idle'`
  (tức khi đang tải bundle `lazy`/loader). Có `role="progressbar"` hoặc vùng `aria-live`, tôn trọng
  `prefers-reduced-motion`.
- `PageLoader`: toàn trang/khối nội dung, biểu tượng quay + chữ "Đang tải…", `role="status"`.
  Có prop `delayMs` (mặc định ~150ms) để KHÔNG chớp nháy khi tải nhanh; cần cleanup timer.
- `HydrateFallback` của route gốc dùng `PageLoader`.
- Trong `MainLayout`, khi chuyển trang, giữ Header/Footer, chỉ vùng nội dung ở trạng thái chờ.
  Nếu màn hình con dùng `Suspense` bên trong thì fallback cũng là `PageLoader` bản gọn (không full-screen).

## Lỗi

- `RouteErrorPage` đọc lỗi bằng `useRouteError()` (kiểu `unknown`) và phân loại bằng type guard
  (`isRouteErrorResponse` và kiểm tra `Error`):
    - 404: "Không tìm thấy trang", gợi ý về trang chủ.
    - 403: "Bạn không có quyền truy cập trang này".
    - Lỗi tải mã nguồn của trang (chunk/dynamic import thất bại, nhận biết qua thông điệp lỗi, ví dụ chứa
      "Failed to fetch dynamically imported module" hoặc "Importing a module script failed"):
      "Không tải được trang. Hãy kiểm tra kết nối mạng rồi thử lại", nút "Tải lại trang".
    - Lỗi khác: "Đã có lỗi xảy ra", nút "Thử lại" và "Về trang chủ".
    - Chỉ ở môi trường phát triển (`import.meta.env.DEV`) mới hiển thị chi tiết lỗi/stack.
      Môi trường sản xuất TUYỆT ĐỐI không lộ stack hay thông điệp kỹ thuật.
- `NotFoundPage` và `ForbiddenPage` dùng lại cùng một component hiển thị lỗi chung (icon, tiêu đề, mô tả, hành động)
  để giao diện nhất quán.
- `AppErrorBoundary` (class component) bọc ngoài `RouterProvider` trong `AppProviders`, bắt lỗi của provider/khởi tạo.
  Giao diện dự phòng tối giản, KHÔNG phụ thuộc router/store/layout (vì có thể chính chúng gây lỗi).
- Mọi nút hành động có chữ tiếng Việt rõ ràng, điều hướng được bằng bàn phím, focus vào tiêu đề lỗi khi hiển thị.

# BƯỚC 5: KHUNG PHÂN QUYỀN (TẮT, ĐỂ SẴN)

Mục tiêu: sau này bật quyền chỉ cần đổi cấu hình và dữ liệu, KHÔNG phải viết lại layout hay route.

- `types.ts`: `Role`, `Permission` (kiểu union chuỗi, ban đầu chỉ vài giá trị giữ chỗ, ví dụ quyền đọc/ghi template,
  dùng thư viện, làm bài; KHÔNG bịa nhiều), `AccessRule` ({ roles?, permissions?, mode?: 'any' | 'all' }),
  `CurrentUser` ({ id, name, roles, permissions }).
- `config.ts`: hằng `ACCESS_CONTROL_ENABLED = false`. Khi `false`, `can()` luôn trả `true` và mọi guard cho qua,
  nhưng toàn bộ mã vẫn chạy trong CI/test.
- `can.ts`: hàm THUẦN `can(user, rule, { enabled })`. Quy tắc: không có rule -> cho qua; tắt kiểm soát -> cho qua;
  bật mà `user` là `null` -> không qua; `mode` mặc định `'any'` cho `roles` và `'all'` cho `permissions` (ghi rõ trong code).
- `useAccessStore.ts` (Zustand): người dùng hiện tại. Ghi chú: hiện CHƯA có đăng nhập, không tạo màn hình đăng nhập.
- `useAccess()`: trả `{ enabled, user, can(rule), hasRole(role) }`.
- `AccessGate`: nhận `rule` và `fallback?`, ẩn phần giao diện không đủ quyền.
- `withAccess(rule, routeObject)`: gắn `handle.access` và thêm `loader` kiểm tra quyền, không đủ quyền thì
  `throw new Response(null, { status: 403 })` để `RouteErrorPage` hiển thị 403. PHẢI kết hợp được với `loader`
  có sẵn của route (gọi loader gốc sau khi kiểm tra quyền thành công). Chưa đăng nhập (khi bật quyền) thì nơi
  xử lý là một hàm `onUnauthenticated` được đánh dấu TODO rõ ràng (sau này chuyển tới trang đăng nhập),
  KHÔNG tự tạo trang đăng nhập.
- `MainNav` và `UserMenu` lọc mục theo `can(handle.access)`.
- Áp dụng `withAccess` cho các route hiện có với rule giữ chỗ hợp lý, vì cờ đang tắt nên hành vi KHÔNG đổi.
- Ghi chú trong code và báo cáo: app không có backend nên đây chỉ là kiểm soát trải nghiệm, KHÔNG phải bảo mật thật.

# BƯỚC 6: TEST (BẮT BUỘC)

Theo skill `create-component` và `create-hook`. Vitest + React Testing Library + user-event.
Component dùng data router: cập nhật hoặc bổ sung `src/test/renderWithProviders.tsx` để dựng bằng
`createMemoryRouter(routes, { initialEntries })` + `RouterProvider` (không dùng `MemoryRouter`),
nhận danh sách route và URL ban đầu.

Cần test:

1. `can.test.ts` (hàm thuần): không rule; tắt kiểm soát; bật và user null; khớp role; khớp permission;
   `any` so với `all`; user thiếu quyền.
2. `useAccess` / `AccessGate`: khi tắt thì luôn hiển thị; khi bật (mock cấu hình) thì ẩn/hiện đúng.
3. `withAccess`: khi tắt thì route load bình thường; khi bật mà thiếu quyền thì ném 403 và `RouteErrorPage` hiện
   nội dung 403; loader gốc vẫn được gọi khi đủ quyền.
4. `MainLayout`: có `header`, `nav`, `main`, `footer`; tên thương hiệu và phiên bản lấy từ `appInfo`;
   mục điều hướng đang chọn có `aria-current="page"`; điều hướng bằng bấm vào mục đổi nội dung;
   "Bỏ qua điều hướng" đưa focus tới `main`; nút đổi giao diện gọi đúng hành động.
5. Mobile: nút menu mở/đóng Drawer, mục điều hướng truy cập được (giả lập chiều rộng bằng cách mock `matchMedia`
   hoặc render riêng `MobileNavDrawer`).
6. `RouteErrorPage`: 404, 403, lỗi tải chunk, lỗi thường; chế độ sản xuất KHÔNG hiện stack (mock `import.meta.env.DEV`);
   nút "Thử lại"/"Về trang chủ" hoạt động.
7. Route `*` hiển thị 404 BÊN TRONG layout (Header/Footer vẫn còn). Một màn hình ném lỗi vẫn giữ Header/Footer.
8. `/` chuyển hướng tới `/library`. `document.title` theo `handle.title` (kiểm tra `useDocumentTitle`).
9. `PageLoader`/`NavigationProgress`: không hiện trước `delayMs`, hiện sau đó (`vi.useFakeTimers()`), có `role="status"`;
   thanh tiến trình xuất hiện khi router ở trạng thái `loading`. Cleanup timer khi unmount.
10. `AppErrorBoundary`: một con ném lỗi -> hiển thị giao diện dự phòng, không crash cả cây.
    Không snapshot, không kiểm tra tên class Tailwind. Tên test mô tả hành vi bằng tiếng Việt.
    Hành vi không test được trong jsdom: ghi rõ trong báo cáo và nêu cách kiểm tra thủ công.

# BƯỚC 7: KIỂM CHỨNG

1. `npm run typecheck` 2. `npm run test` (toàn bộ) 3. `npm run build`
   (dùng lệnh của trình quản lý gói đang dùng).
2. Kiểm tra bundle: mỗi màn hình tính năng được tách thành chunk riêng nhờ `lazy` (xem đầu ra của build).
3. Quét (kết quả phải rỗng, trừ file test):
    - `grep -rnE "<Route[ >/]|<Routes|createRoutesFromElements|<BrowserRouter" src`
    - màu/kích thước hard-code như ở skill style.
4. Kiểm tra phụ thuộc: `shared/` không import `features/` hay `app/`; `features/` không import `app/`.
5. Hướng dẫn người dùng tự kiểm tra bằng mắt: mọi route, URL không tồn tại, ngắt mạng rồi mở một màn hình
   để thấy lỗi tải chunk, đổi sáng/tối, thu nhỏ về mobile, thử điều hướng bằng phím Tab.
   Không báo "xong" nếu chưa chạy. Không chạy được thì nói rõ và đưa lệnh để người dùng tự chạy.

# ĐỊNH DẠNG BÁO CÁO CUỐI

1. Phiên bản React Router và các phát hiện từ tài liệu (Bước 1).
2. Danh sách file đã tạo/sửa và cập nhật trong `AGENTS.md`.
3. Cây route cuối cùng (path, handle, access, lazy hay không).
4. Kết quả từng lệnh kiểm chứng.
5. Khác biệt so với ảnh mẫu hoặc yêu cầu, và lý do.
6. Việc cần làm khi bật phân quyền sau này (liệt kê điểm cần sửa: cờ, store, `onUnauthenticated`, rule từng route).
   Sau báo cáo, DỪNG và chờ chỉ dẫn.
