# Hướng dẫn chung cho Copilot

## Tổng quan dự án

<!-- Mô tả 1-2 câu: dự án làm gì, dành cho ai -->

English learning là ứng dụng web giúp người dùng tạo mẫu các câu hỏi và câu trả lời để học tiếng Anh, xây dựng bằng React.

## Tech stack

- React 19, TypeScript, Vite
- Styling: Tailwind, styled-components
- State: Zustand, Context
- Data fetching: TanStack Query, Axios
- Test: Jest + React Testing Library

## Lệnh thường dùng

- `npm run dev`: chạy dev server
- `npm run build`: build production
- `npm run lint`: kiểm tra ESLint
- `npm run test`: chạy test

## Cấu trúc thư mục

- `src/features/<tên>/`: Chứa các tính năng
- `src/components/ui/`: Các component dùng chung
- `src/hooks/`, `src/lib/`, `src/services/`, `src/store/`: Phần dùng chung
- Bối cảnh chi tiết: xem `docs/ai/architecture.md` và `docs/ai/conventions.md`

## Quy ước chung

- TypeScript strict, không dùng `any` (dùng `unknown` rồi thu hẹp kiểu)
- Dùng function component và hooks, không dùng class component
- Đặt tên: component `PascalCase`, hook `useXxx`, file util `camelCase`
- Import theo alias `@/` thay vì đường dẫn tương đối dài
- Mỗi feature export qua `index.ts`, không import sâu vào thư mục của feature khác

## Không được làm

- Không được phép cài thêm bất kỳ thư viện nào khác, phải hỏi trước khi làm.
- Không sửa `src/components/ui/` nếu chưa được yêu cầu
- Không thêm thư viện mới khi chưa hỏi
- Không hardcode API key, URL hay secret; dùng biến môi trường (`import.meta.env`)
- Không xoá hoặc bỏ qua test đang có để làm cho test "pass"
- Các features không được sử dụng hook và component của nhau. Chỉ sử dụng các hook và component của chính features đó.
- `src/hooks/`, `src/lib/`, `src/services/`, `src/store/`: khi thực hiện feature, chỉ được phép dùng, không được chỉnh sửa.

## Cách phản hồi

- Phải có comment code cho từng component/hooks/services/... được tạo ra và đính kèm cách sử dụng chúng.
- Trả lời bằng tiếng Việt, giữ nguyên thuật ngữ kỹ thuật tiếng Anh
- Giải thích ngắn gọn lý do khi thay đổi lớn; không giải thích điều hiển nhiên
- Nếu yêu cầu chưa rõ, hỏi lại trước khi viết nhiều code
