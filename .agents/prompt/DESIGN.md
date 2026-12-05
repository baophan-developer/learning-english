---
name: "Sứ & Trời"
description: "A crisp, editorial workspace design system pairing pure porcelain whites with bright sky blue for focused lesson authoring and exercise creation."
---

## Overview

Sứ & Trời is a clean, editorial workspace design system crafted for educators and language-learning creators building structured lesson templates and multi-format exercises. Pairing the crispness of glazed porcelain white surfaces with bright, airy sky blue accents, it keeps reading and writing comfortable without warm beige tints.

The interface prioritizes clarity and focus: generous whitespace, crisp low-contrast borders, subtle tonal elevation, and a monorepo typographic hierarchy that separates editorial lesson prose from structured interactive controls.

## Colors

The palette pairs cool glazed porcelain whites (`#FFFFFF`, `#F7F9FB`, `#F2F4F6`) with vibrant sky blue (`#006194` and `#007BB9`) for primary actions and active states, supported by airy sky-mist containers (`#C1E0FF`) and coastal slate secondary tones.

- **Primary:** Bright, accessible sky blue for primary actions, active exercise type indicators, and key focus rings.
- **Secondary:** Clean slate blue for secondary controls, metadata, and subtle interactive chips.
- **Surfaces:** Cool porcelain white (`#F7F9FB`) as the canvas ground, stepping to pure glazed porcelain (`#FFFFFF`) for active editors and soft porcelain (`#F2F4F6`, `#ECEEF0`) for recessed toolbars and panels.

```yaml
colors:
    light:
        primary: "#006194"
        on-primary: "#FFFFFF"
        primary-container: "#007BB9"
        on-primary-container: "#FDFCFF"
        secondary: "#43617C"
        on-secondary: "#FFFFFF"
        secondary-container: "#C1E0FF"
        on-secondary-container: "#45647F"
        tertiary: "#894D00"
        on-tertiary: "#FFFFFF"
        tertiary-container: "#AC6200"
        on-tertiary-container: "#FFFBFF"
        error: "#BA1A1A"
        on-error: "#FFFFFF"
        error-container: "#FFDAD6"
        on-error-container: "#93000A"
        background: "#F7F9FB"
        on-background: "#191C1E"
        surface: "#F7F9FB"
        surface-dim: "#D8DADC"
        surface-bright: "#F7F9FB"
        surface-container-lowest: "#FFFFFF"
        surface-container-low: "#F2F4F6"
        surface-container: "#ECEEF0"
        surface-container-high: "#E6E8EA"
        surface-container-highest: "#E0E3E5"
        on-surface: "#191C1E"
        surface-variant: "#DBE3EE"
        on-surface-variant: "#3F4850"
        outline: "#707881"
        outline-variant: "#BFC7D2"
        inverse-surface: "#2D3133"
        inverse-on-surface: "#EFF1F3"
        inverse-primary: "#93CCFF"
        shadow: "#000000"
        scrim: "#000000"
    dark:
        primary: "#93CCFF"
        on-primary: "#003351"
        primary-container: "#3198DC"
        on-primary-container: "#001524"
        secondary: "#ABCAE9"
        on-secondary: "#11334B"
        secondary-container: "#2D4C66"
        on-secondary-container: "#9DBCDA"
        tertiary: "#FFB875"
        on-tertiary: "#4B2800"
        tertiary-container: "#D07D1C"
        on-tertiary-container: "#210E00"
        error: "#FFB4AB"
        on-error: "#690005"
        error-container: "#93000A"
        on-error-container: "#FFDAD6"
        background: "#101415"
        on-background: "#E0E3E5"
        surface: "#101415"
        surface-dim: "#101415"
        surface-bright: "#363A3B"
        surface-container-lowest: "#0B0F10"
        surface-container-low: "#191C1E"
        surface-container: "#1D2022"
        surface-container-high: "#272A2C"
        surface-container-highest: "#323537"
        on-surface: "#E0E3E5"
        surface-variant: "#3F4850"
        on-surface-variant: "#BFC7D2"
        outline: "#89929B"
        outline-variant: "#3F4850"
        inverse-surface: "#E0E3E5"
        inverse-on-surface: "#2D3133"
        inverse-primary: "#006398"
        shadow: "#000000"
        scrim: "#000000"
```

## Typography

**Bitter** brings warm editorial character to page titles, lesson headings, and exercise prompts. **Monorepo** handles UI controls, form labels, navigation, and dense interactive builders with crisp clarity. **Source Code Pro** is reserved for structured tokens, blank placeholders (`___`), and keyboard shortcuts.

```yaml
typography:
    display-md:
        fontFamily: "Monorepo"
        fontSize: 32px
        fontWeight: 600
        lineHeight: 40px
        letterSpacing: -0.5px
    headline-lg:
        fontFamily: "Monorepo"
        fontSize: 24px
        fontWeight: 600
        lineHeight: 32px
        letterSpacing: -0.25px
    headline-md:
        fontFamily: "Monorepo"
        fontSize: 20px
        fontWeight: 600
        lineHeight: 28px
        letterSpacing: -0.15px
    title-lg:
        fontFamily: "Monorepo"
        fontSize: 18px
        fontWeight: 600
        lineHeight: 26px
        letterSpacing: 0px
    title-md:
        fontFamily: "Monorepo"
        fontSize: 15px
        fontWeight: 600
        lineHeight: 22px
        letterSpacing: 0px
    body-lg:
        fontFamily: "Monorepo"
        fontSize: 15px
        fontWeight: 400
        lineHeight: 24px
        letterSpacing: 0px
    body-md:
        fontFamily: "Monorepo"
        fontSize: 14px
        fontWeight: 400
        lineHeight: 20px
        letterSpacing: 0px
    body-sm:
        fontFamily: "Monorepo"
        fontSize: 12px
        fontWeight: 400
        lineHeight: 18px
        letterSpacing: 0.1px
    label-lg:
        fontFamily: "Monorepo"
        fontSize: 14px
        fontWeight: 500
        lineHeight: 20px
        letterSpacing: 0px
    label-md:
        fontFamily: "Monorepo"
        fontSize: 12px
        fontWeight: 500
        lineHeight: 16px
        letterSpacing: 0.2px
    label-sm:
        fontFamily: "Monorepo"
        fontSize: 11px
        fontWeight: 500
        lineHeight: 14px
        letterSpacing: 0.3px
    mono-sm:
        fontFamily: "Monorepo"
        fontSize: 12px
        fontWeight: 500
        lineHeight: 18px
        letterSpacing: 0px
```

## Layout & Spacing

The desktop workspace uses a full-width, three-part vertical shell (Header, dual-pane Content, Footer) bounded to a comfortable `1440px` max container with `24px` outer margins and `24px` column gutters between the Lesson Knowledge Editor and the Exercise Template Builder. All spacing follows a strict `4px` / `8px` rhythm. On smaller viewports (`< 1024px`), the two-column workspace stacks vertically into single-column panes.

The header user area is a single profile button with a circular initials avatar. At desktop widths it also shows the user's display name and role label; below `1024px` it keeps only the avatar visible while retaining the full name and role in the button's accessible name.

```yaml
spacing:
    gutter-xs: 4px
    gutter-sm: 8px
    gutter-md: 16px
    gutter-lg: 24px
    gutter-xl: 32px
    section: 48px
    page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through **tonal layering and low-contrast hairline borders** rather than heavy drop shadows. The ceramic ground (`surface`) hosts crisp porcelain cards (`surface-container-lowest`) framed by `1px` `outline-variant` borders. Recessed zones such as editor toolbars and exercise type tabs sit on `surface-container-low` or `surface-container`. Shadows are omitted except on subtle hover/focus states (`0 1px 3px rgba(27, 28, 26, 0.04)`).

## Shapes

Soft, approachable geometry inspired by Claude's editorial cards: `8px` default radius for inputs and buttons, `12px` for nested exercise items, `16px` for primary workspace panes, and `9999px` pill shapes for avatar badges, status chips, and compact tags.

```yaml
rounded:
    sm: 4px
    DEFAULT: 8px
    md: 12px
    lg: 16px
    xl: 24px
    full: 9999px
```

## Motion & Micro-interaction

Motion is quiet and responsive. Interactive controls (buttons, tabs, exercise cards) respond within `120ms` using `ease-out` on color, border, and subtle `opacity` shifts. Switching exercise types reveals the new builder panel with a `180ms` deceleration curve. Nothing loops or bounces.

```yaml
motion:
    state-change:
        duration: 120ms
        delay: 0ms
        timingFunction: ease-out
    surface-enter:
        duration: 180ms
        delay: 0ms
        timingFunction: cubic-bezier(0.2, 0, 0, 1)
    surface-exit:
        duration: 120ms
        delay: 0ms
        timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Calm, clear, and educator-friendly in natural Vietnamese. Avoid marketing buzzwords or robotic phrasing.
- **Capitalisation:** Sentence case for headings, buttons, tabs, and form labels.
- **Terminology:** Use consistent Vietnamese pedagogical terms: "Kiến thức bài học" (Lesson knowledge), "Tạo bài tập" (Exercise builder), "Template bài tập" (Exercise template), "Đáp án đúng" (Correct answer), "Giáo viên" (Teacher), "Học viên" (Student), and "Hồ sơ" (Profile).
- **Button and action labels:** Action-oriented verb phrases ("Lưu template", "Thêm câu hỏi", "Xuất bài tập").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

### Nền tảng (ui/, không gắn React Hook Form)

- ➕ **Input Field** → `@/shared/components/ui/input-field.html`
- ➕ **Textarea** → `@/shared/components/ui/textarea.html` (tự giãn chiều cao, có bộ đếm ký tự)
- ➕ **Select** → `@/shared/components/ui/select.html`
- ➕ **Autocomplete** → `@/shared/components/ui/autocomplete.html`
- ➕ **Checkbox** → `@/shared/components/ui/checkbox.html`
- ➕ **Radio** → `@/shared/components/ui/radio.html` (gồm dạng nhóm và dạng thẻ chọn dạng câu hỏi)
- ➕ **Switch** → `@/shared/components/ui/switch.html`
- ➕ **Number Stepper** → `@/shared/components/ui/number-stepper.html` (nhập điểm, có nút +/−)
- ➕ **Tag Input** → `@/shared/components/ui/tag-input.html` (nhập danh sách từ khóa, gợi ý từ vựng)
- ➕ **File Upload** → `@/shared/components/ui/file-upload.html` (import JSON)

### Bọc form (form/, gắn React Hook Form)

- ➕ **Form Field** → `@/shared/components/form/form-field.html` (khung chung: nhãn, gợi ý, lỗi, dấu bắt buộc)
- ➕ **Text Field** → `@/shared/components/form/text-field.html`
- ➕ **Textarea Field** → `@/shared/components/form/textarea-field.html`
- ➕ **Number Field** → `@/shared/components/form/number-field.html`
- ➕ **Select Field** → `@/shared/components/form/select-field.html`
- ➕ **Checkbox Group Field** → `@/shared/components/form/checkbox-group-field.html`
- ➕ **Radio Group Field** → `@/shared/components/form/radio-group-field.html`
- ➕ **Switch Field** → `@/shared/components/form/switch-field.html`
- ➕ **Rich Text Field** → `@/shared/components/form/rich-text-field.html` (bọc `RichTextEditor` bằng `Controller`)
- ➕ **Field Array Row** → `@/shared/components/form/field-array-row.html` (một dòng đáp án hoặc một cặp nối câu: ô nhập, đánh dấu đúng, xóa, kéo thả)
- ➕ **Form Actions** → `@/shared/components/form/form-actions.html` (thanh Lưu/Hủy dính ở footer editor)

### Riêng cho bài tập (features/exercises/)

- ➕ **Blank Input** → `@/features/exercises/components/blank-input.html` (ô điền trong câu, font manrope, có trạng thái đúng/sai)

### Hành động và điều hướng

- ➕ **Button** → `@/shared/components/ui/button.html` (thêm dạng nguy hiểm, nền trong suốt, đang tải)
- ➕ **Tabs** → `@/shared/components/ui/tabs.html`
- ➕ **Dropdown Menu** → `@/shared/components/ui/dropdown-menu.html` (menu "⋯" trên thẻ)
- ➕ **Breadcrumb** → `@/shared/components/ui/breadcrumb.html`
- ➕ **Pagination** → `@/shared/components/ui/pagination.html`
- ➕ **Sidebar Nav** → `@/shared/components/ui/sidebar-nav.html`

### Bề mặt và lớp phủ

- ➕ **Card** → `@/shared/components/ui/card.html`
- ➕ **Modal** → `@/shared/components/ui/modal.html` (thêm dạng xác nhận xóa)
- ➕ **Drawer** → `@/shared/components/ui/drawer.html`
- ➕ **Popover** → `@/shared/components/ui/popover.html`
- ➕ **Tooltip** → `@/shared/components/ui/tooltip.html`
- ➕ **Accordion** → `@/shared/components/ui/accordion.html` (thu gọn Kiến thức trên mobile)
- ➕ **Divider** → `@/shared/components/ui/divider.html`

### Hiển thị và phản hồi

- ➕ **Chip** → `@/shared/components/ui/chip.html`
- ➕ **Badge** → `@/shared/components/ui/badge.html` (điểm, dạng câu hỏi, trạng thái)
- ➕ **Alert** → `@/shared/components/ui/alert.html` (thông tin, thành công, cảnh báo, lỗi)
- ➕ **Toast** → `@/shared/components/ui/toast.html`
- ➕ **Empty State** → `@/shared/components/ui/empty-state.html`
- ➕ **Skeleton** → `@/shared/components/ui/skeleton.html`
- ➕ **Spinner** → `@/shared/components/ui/spinner.html`
- ➕ **Progress** → `@/shared/components/ui/progress.html` (tiến độ làm bài)
- ➕ **Page Header** → `@/shared/components/ui/page-header.html`
- ➕ **Toolbar** → `@/shared/components/ui/toolbar.html` (thanh công cụ rich text)

### Riêng cho bài tập và thực hành

- ➕ **Hint Box** → `@/features/exercises/components/hint-box.html` (gợi ý từ vựng, gợi ý ngữ pháp)
- ➕ **Feedback Banner** → `@/features/exercises/components/feedback-banner.html` (đúng, sai, tự đối chiếu)
- ➕ **Draggable Chip** → `@/features/exercises/components/draggable-chip.html` (sắp xếp từ, nối câu)
- ➕ **Question Navigator** → `@/features/practice/components/question-navigator.html` (chưa làm, đang làm, đúng, sai, tự đối chiếu)

## Agent rules

1. Mọi màu, cỡ chữ, khoảng cách, bo góc PHẢI lấy từ token trong file này
   thông qua class Tailwind. Cấm hard-code mã hex hoặc giá trị px tùy ý (`text-[#123456]`, `p-[13px]`).
2. Không dùng bảng màu mặc định của Tailwind (`blue-500`, `gray-200`...). Chỉ dùng token đã khai báo.
3. Trước khi tạo component UI, kiểm tra `src/shared/components/ui/`. Đã có thì dùng lại.
4. Mỗi component mới phải đủ các trạng thái ở mục "Trạng thái tương tác" và hỗ trợ cả light lẫn dark.
5. Nội dung chữ: tiếng Việt, theo mục "Voice & Content Strategy" và bảng thuật ngữ.
6. File HTML trong `components/` chỉ là THAM KHẢO hình thức. Chuyển thành React component,
   không chép nguyên HTML, không giữ style nội tuyến.
7. Không thêm thư viện UI hoặc font ngoài danh sách đã duyệt.

```css
/* src/app/styles/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
    :root {
        --primary: 0 97 148;
        --on-primary: 255 255 255;
        --background: 247 249 251;
        --on-background: 25 28 30;
        --surface: 247 249 251;
        --surface-container-lowest: 255 255 255;
        --surface-container-low: 242 244 246;
        --on-surface: 25 28 30;
        --outline: 112 120 129;
        --outline-variant: 191 199 210;
        --error: 186 26 26;
        /* ... khai báo đủ toàn bộ token còn lại theo bảng màu light */
    }
    .dark {
        --primary: 147 204 255;
        --on-primary: 0 51 81;
        --background: 16 20 21;
        --on-background: 224 227 229;
        --surface: 16 20 21;
        --surface-container-lowest: 11 15 16;
        --surface-container-low: 25 28 30;
        --on-surface: 224 227 229;
        --outline: 137 146 155;
        --outline-variant: 63 72 80;
        --error: 255 180 171;
        /* ... đủ token còn lại theo bảng màu dark */
    }
}
```

```typescript
// tailwind.config.ts (trích)
import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
    darkMode: "class",
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: token("primary"),
                "on-primary": token("on-primary"),
                background: token("background"),
                surface: token("surface"),
                "surface-lowest": token("surface-container-lowest"),
                "surface-low": token("surface-container-low"),
                "on-surface": token("on-surface"),
                outline: token("outline"),
                "outline-variant": token("outline-variant"),
                error: token("error"),
                success: token("success"),
                // ... các token còn lại
            },
            fontFamily: {
                sans: ['"Manrope"', "system-ui", "sans-serif"],
            },
            borderRadius: {
                sm: "4px",
                DEFAULT: "8px",
                md: "12px",
                lg: "16px",
                xl: "24px",
            },
            screens: { lg: "1024px" },
        },
    },
} satisfies Config;
```
