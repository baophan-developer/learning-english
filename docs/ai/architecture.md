# Kiến trúc dự án

> Tài liệu bối cảnh cho Copilot. Cập nhật khi kiến trúc thay đổi.

## Tổng quan dự án

English Learning là ứng dụng web đơn giản giúp người dùng tự học tiếng Anh.

### Chức năng chính

1. **Tạo bài học:** Người dùng tự tạo các bài học, mỗi bài gồm nhiều cặp câu
   (một câu tiếng Việt và bản dịch tiếng Anh tương ứng).
2. **Luyện tập:** Ứng dụng hiển thị lần lượt từng câu tiếng Việt, người dùng nhập
   bản dịch tiếng Anh vào ô trả lời.
3. **Kiểm tra kết quả:** Sau khi nộp, ứng dụng so sánh từng từ với đáp án:
    - Từ đúng được tô **xanh**
    - Từ sai được tô **đỏ**

### Thuật ngữ

- **Bài học (lesson):** tập hợp các cặp câu do người dùng tạo
- **Cặp câu:** một câu tiếng Việt và đáp án tiếng Anh tương ứng

## Sơ đồ tầng

```
UI (components) → Hooks (state + data) → Services (API client) → Backend
```

- **UI**: chỉ hiển thị và nhận tương tác
- **Hooks**: kết nối UI với dữ liệu, chứa logic tái sử dụng
- **Services**: gọi API, validate, chuyển đổi dữ liệu

## Cấu trúc thư mục

| Thư mục              | Vai trò                                           |
| -------------------- | ------------------------------------------------- |
| `src/app/`           | Khởi tạo: providers, router                       |
| `src/features/`      | Code theo tính năng, mỗi feature độc lập          |
| `src/components/ui/` | Component dùng chung, không chứa logic nghiệp vụ  |
| `src/services/`      | API client chung                                  |
| `src/store/`         | State toàn cục (chỉ cho state thực sự dùng chung) |

## Quy tắc phụ thuộc

- Feature không import sâu vào feature khác; chỉ qua `index.ts`
- `components/ui` không import từ `features`
- State cục bộ ưu tiên hơn state toàn cục

## Quản lý state

<!-- Khi nào dùng state cục bộ, server state, global store -->

## Routing và xác thực

<!-- Cấu trúc route, bảo vệ route, cách lưu token -->

## Tích hợp bên ngoài

<!-- API backend, dịch vụ bên thứ ba, biến môi trường cần có -->

## Quyết định kỹ thuật quan trọng

<!-- Ghi ngắn: quyết định, lý do, ngày. Ví dụ: "Chọn Zustand thay Redux vì app nhỏ (2026-01)" -->
