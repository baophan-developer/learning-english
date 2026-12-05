---
name: create-hook
description: Dùng khi được yêu cầu tạo mới hoặc tách một custom React hook (useXxx) - hook dùng chung, hook gắn Zustand store, hook form React Hook Form + Yup, hook điều phối logic của màn hình. BẮT BUỘC viết kèm test. Không dùng cho việc tạo component (dùng create-component) hay tạo store.
---

# Skill: Tạo hook

## Bước 0: Đọc trước khi làm

- Đọc `AGENTS.md` mục 5 và mục 7.
- Tìm hook tương tự trong `src/shared/hooks/` và `src/features/<feature>/hooks/`. Có sẵn thì tái sử dụng.
- Tự hỏi: logic này có cần React không (state, effect, context)?
  Nếu KHÔNG, nó phải là HÀM THUẦN (`.ts`), không phải hook. Xem Bước 2.

## Bước 1: Chọn vị trí

| Loại hook                                                                      | Đặt ở                                                    |
| ------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Chung, không biết gì về nghiệp vụ (useDebounce, useLocalStorage, useToggle...) | `src/shared/hooks/`                                      |
| Thuộc một feature (useLibraryFilter, usePracticeSession, useTemplateForm...)   | `src/features/<feature>/hooks/`                          |
| Hook chỉ một component dùng và rất ngắn                                        | Để cùng file component, nhưng vẫn phải test nếu có logic |

Cấm:

- `shared/hooks/` import từ `features/` hoặc `app/`.
- Import sâu vào hook của feature khác. Chỉ qua `features/<tên>/index.ts`. Cần dùng chung thì đưa xuống `shared/`.
- Tạo store trong hook. Store Zustand nằm trong `store/`, hook chỉ đọc/ghi qua selector.

## Bước 2: Tách logic thuần khỏi hook

Phần tính toán, lọc, sắp xếp, chấm điểm, biến đổi dữ liệu viết thành hàm thuần trong file riêng (ví dụ `filterLessons.ts`).
Hook chỉ làm nhiệm vụ nối: state + effect + gọi hàm thuần. Hàm thuần được test riêng, đơn giản và nhanh.

## Bước 3: Viết hook

- File `useXxx.ts` (không dùng `.tsx` trừ khi trả JSX, mà hook thì không nên). 1 hook chính / file.
- Khai báo rõ kiểu tham số và kiểu trả về (`interface UseXxxOptions`, `interface UseXxxResult`). Không dùng `any`.
- Trả về object có tên (`{ value, setValue }`). Chỉ dùng tuple khi ≤2 phần tử và theo thông lệ (như `useState`).
- `useEffect`:
    - Mọi side effect phải có cleanup nếu tạo timer, listener, subscription.
    - Mảng phụ thuộc đầy đủ. Không tắt rule exhaustive-deps để "cho chạy".
    - Không dùng effect để tính dữ liệu dẫn xuất. Hãy tính trực tiếp trong render hoặc `useMemo`.
- `useMemo`/`useCallback` chỉ dùng khi có lý do rõ (identity ổn định cho dependency, tính toán nặng). Không rắc khắp nơi.
- Hook dùng Zustand: chọn từng phần bằng selector, KHÔNG gọi `useStore()` lấy cả store (gây render thừa):
  `const items = useTemplateStore((s) => s.templates)`.
- Hook form: dùng React Hook Form + `yupResolver`, schema nằm cạnh feature, thông báo lỗi tiếng Việt.
- Không truy cập `localStorage` trực tiếp. Dùng `@/shared/lib/storage`.
- Không hard-code route. Lấy từ `ROUTES`.

## Bước 4: Viết test (BẮT BUỘC)

Mọi hook mới phải có `useXxx.test.ts` cạnh file hook. Hàm thuần tách ở Bước 2 có file test riêng.

Công cụ: Vitest + `renderHook` và `act` từ `@testing-library/react`.

Các trường hợp tối thiểu:

1. **Giá trị khởi tạo**: kết quả ban đầu đúng với tham số mặc định và tham số truyền vào.
2. **Mỗi hành động trả về**: gọi từng hàm trong `act(...)` rồi kiểm tra state thay đổi đúng.
3. **Cập nhật khi tham số đổi**: dùng `rerender` với props mới.
4. **Dọn dẹp**: `unmount` rồi kiểm tra timer/listener được hủy (không còn gọi callback).
5. **Biên và lỗi**: dữ liệu rỗng, giá trị sai, id không tồn tại.
6. **Hook gắn store**: reset store trong `beforeEach` bằng `useXxxStore.setState(initialState, true)`. Kiểm tra cả việc ghi vào store lẫn đọc ra.
7. **Hook có thời gian** (debounce, timeout): dùng `vi.useFakeTimers()` và `vi.advanceTimersByTime(...)`. Nhớ gọi `vi.useRealTimers()` trong `afterEach`.

Quy tắc viết test:

- Test API công khai của hook (giá trị trả về), không test biến nội bộ.
- Thay đổi state luôn bọc trong `act`.
- Test độc lập, không dùng chung state giữa các test.
- Hook cần router/provider: truyền `wrapper` cho `renderHook`.
- Tên test mô tả hành vi, bằng tiếng Việt.

## Bước 5: Kiểm chứng

1. `npm run typecheck`
2. `npm run test -- <đường dẫn file test>`
3. `npm run lint` (nếu có)

Không báo "xong" khi chưa chạy. Nếu không chạy được, nói rõ và đưa lệnh cho người dùng.

## Checklist hoàn thành

- [ ] Đặt đúng vị trí, `shared/hooks` không import từ `features/`
- [ ] Logic thuần đã tách ra hàm riêng và có test riêng
- [ ] Có kiểu trả về tường minh, không `any`
- [ ] Effect có cleanup và mảng phụ thuộc đầy đủ
- [ ] Zustand dùng selector, không lấy cả store
- [ ] Có file `.test.ts` đủ các nhóm trường hợp liên quan (bỏ nhóm không áp dụng và ghi lý do)
- [ ] Typecheck và test đều chạy qua

## Báo cáo cuối

Liệt kê: file đã tạo, lý do chọn vị trí, phần logic đã tách ra hàm thuần, kết quả typecheck/test, và điều chưa chắc.

## Mẫu

- `templates/useHook.ts.md`
- `templates/useHook.test.ts.md`
