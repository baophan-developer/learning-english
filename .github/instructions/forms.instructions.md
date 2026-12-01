---
applyTo: "src/**/*.tsx"
---

# Hướng dẫn xây dựng form: React Hook Form + Controller + Compound Component

## Nguyên tắc bắt buộc

1. **Mọi input của form phải đi qua `Controller`** của React Hook Form. Không dùng `register()` trực tiếp và không dùng `useState` để quản lý giá trị input trong form.
2. **Mỗi loại input là một compound component** nằm trong `src/components/ui/form/`, truy cập qua namespace `Form`:
   `Form.FormContainer`, `Form.TextField`, `Form.TextAreaField`...
3. **Trước khi tạo component mới, phải kiểm tra `src/components/ui/form/` xem đã có chưa.** Có rồi thì dùng lại, chưa có thì tạo mới đúng quy ước ở dưới.
4. **Component của feature (`features/*/components/`) không được import `Controller`, `useFormContext` hay thẻ `<input>` trực tiếp.** Chỉ dùng `Form.*`.
5. Việc thêm component mới vào `src/components/ui/form/` được phép, vì đây là yêu cầu có chủ đích. Không sửa các component UI khác ngoài thư mục này.

## Cấu trúc thư mục

```
src/components/ui/form/
├── Form.tsx              # Gắn các thành phần thành compound component
├── FormContainer.tsx     # FormProvider + thẻ <form>
├── FieldWrapper.tsx      # Label, helper text, thông báo lỗi (dùng chung cho mọi field)
├── TextField.tsx         # <input> dùng Controller
├── TextAreaField.tsx     # <textarea> dùng Controller
├── types.ts              # Kiểu dùng chung
└── index.ts              # export { Form }
```

## Quy ước thiết kế

- Tên prop `name` có kiểu `Path<T>` để TypeScript kiểm tra tên field theo schema.
- Field lấy `control` từ `useFormContext()`, nên **không truyền `control` qua props**.
- Mỗi field tự hiển thị: label, helper text (tuỳ chọn), thông báo lỗi từ `fieldState.error`.
- Accessibility bắt buộc: `<label htmlFor>`, `aria-invalid`, `aria-describedby` trỏ tới lỗi hoặc helper text, dùng `useId()` để sinh id.
- Props còn lại của thẻ HTML gốc (`placeholder`, `type`, `disabled`, `autoComplete`...) được truyền xuống phần tử input.
- Validation đặt ở **schema** (Zod + `zodResolver`) khi dự án đã dùng Zod; không đặt `rules` rải rác trong từng field.
- Giá trị `undefined` phải được chuyển thành chuỗi rỗng (`value ?? ""`) để tránh cảnh báo controlled/uncontrolled.
- Style tuân theo quy ước styling của dự án.

## Mã mẫu

### `types.ts`

```ts
export interface BaseFieldProps {
	label: string;
	helperText?: string;
}
```

### `FieldWrapper.tsx`

```tsx
import type {ReactNode} from "react";

interface FieldWrapperProps {
	id: string;
	label: string;
	helperText?: string;
	error?: string;
	children: ReactNode;
}

export function FieldWrapper({
	id,
	label,
	helperText,
	error,
	children,
}: FieldWrapperProps) {
	return (
		<div>
			<label htmlFor={id}>{label}</label>
			{children}
			{helperText && !error && <p id={`${id}-helper`}>{helperText}</p>}
			{error && (
				<p id={`${id}-error`} role='alert'>
					{error}
				</p>
			)}
		</div>
	);
}
```

### `FormContainer.tsx`

```tsx
import type {FormHTMLAttributes, ReactNode} from "react";
import {
	FormProvider,
	type FieldValues,
	type SubmitHandler,
	type UseFormReturn,
} from "react-hook-form";

interface FormContainerProps<T extends FieldValues> extends Omit<
	FormHTMLAttributes<HTMLFormElement>,
	"onSubmit"
> {
	form: UseFormReturn<T>;
	onSubmit: SubmitHandler<T>;
	children: ReactNode;
}

export function FormContainer<T extends FieldValues>({
	form,
	onSubmit,
	children,
	...formProps
}: FormContainerProps<T>) {
	return (
		<FormProvider {...form}>
			<form noValidate onSubmit={form.handleSubmit(onSubmit)} {...formProps}>
				{children}
			</form>
		</FormProvider>
	);
}
```

### `TextField.tsx`

```tsx
import {useId, type InputHTMLAttributes} from "react";
import {Controller, useFormContext, type FieldValues, type Path} from "react-hook-form";
import {FieldWrapper} from "./FieldWrapper";
import type {BaseFieldProps} from "./types";

interface TextFieldProps<T extends FieldValues>
	extends
		BaseFieldProps,
		Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "defaultValue" | "value"> {
	name: Path<T>;
}

export function TextField<T extends FieldValues>({
	name,
	label,
	helperText,
	id,
	...inputProps
}: TextFieldProps<T>) {
	const {control} = useFormContext<T>();
	const autoId = useId();
	const inputId = id ?? autoId;

	return (
		<Controller
			name={name}
			control={control}
			render={({field, fieldState}) => {
				const error = fieldState.error?.message;
				const describedBy = error
					? `${inputId}-error`
					: helperText
						? `${inputId}-helper`
						: undefined;

				return (
					<FieldWrapper
						id={inputId}
						label={label}
						helperText={helperText}
						error={error}
					>
						<input
							{...inputProps}
							{...field}
							id={inputId}
							value={field.value ?? ""}
							aria-invalid={!!error}
							aria-describedby={describedBy}
						/>
					</FieldWrapper>
				);
			}}
		/>
	);
}
```

### `Form.tsx` (compound component)

```tsx
import {FormContainer} from "./FormContainer";
import {TextField} from "./TextField";
import {TextAreaField} from "./TextAreaField";

export const Form = {
	FormContainer,
	TextField,
	TextAreaField,
};
```

### `index.ts`

```ts
export {Form} from "./Form";
```

## Cách dùng trong feature

```tsx
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {Form} from "@/components/ui/form";

const pairSchema = z.object({
	vietnamese: z.string().trim().min(1, "Vui lòng nhập câu tiếng Việt"),
	english: z.string().trim().min(1, "Vui lòng nhập câu tiếng Anh"),
});
type PairFormValues = z.infer<typeof pairSchema>;

export function PairForm({onAdd}: {onAdd: (v: PairFormValues) => void}) {
	const form = useForm<PairFormValues>({
		resolver: zodResolver(pairSchema),
		defaultValues: {vietnamese: "", english: ""},
	});

	const handleSubmit = (values: PairFormValues) => {
		onAdd(values);
		form.reset();
		form.setFocus("vietnamese");
	};

	return (
		<Form.FormContainer form={form} onSubmit={handleSubmit}>
			<Form.TextField<PairFormValues> name='vietnamese' label='Câu tiếng Việt' />
			<Form.TextField<PairFormValues>
				name='english'
				label='Câu tiếng Anh (đáp án)'
			/>
			<button type='submit'>Thêm câu</button>
		</Form.FormContainer>
	);
}
```

Ghi chú: cú pháp `<Form.TextField<PairFormValues> ... />` truyền kiểu form vào field để `name` được kiểm tra chặt.

## Khi cần thêm loại input mới (Select, Checkbox, Radio...)

1. Tạo file `XxxField.tsx` trong `src/components/ui/form/`, theo đúng khuôn của `TextField.tsx`: dùng `Controller` + `useFormContext` + `FieldWrapper`.
2. Thêm vào object `Form` trong `Form.tsx`.
3. Không export component riêng lẻ ra ngoài; chỉ truy cập qua `Form.Xxx`.
4. Viết test cho component mới.

## Checklist trước khi hoàn thành

- [ ] Không còn `register(...)` hay `useState` cho input trong form
- [ ] Feature chỉ import `Form` từ `@/components/ui/form`
- [ ] Mỗi field có label, `aria-invalid`, `aria-describedby`
- [ ] Lỗi hiển thị ngay dưới field tương ứng
- [ ] Nhấn Enter gửi được form; submit xong reset và focus lại ô đầu tiên
- [ ] Không có `any`; `name` được kiểm tra kiểu theo schema
- [ ] Đã có test cho component mới trong `ui/form`
- [ ] `npm run lint` và `npm run test` đều pass

## Không được làm

- Không dùng `Controller` trực tiếp trong component của feature
- Không tạo input riêng lẻ ngoài `src/components/ui/form/` cho cùng mục đích
- Không truyền `control` thủ công qua nhiều tầng props
- Không thêm thư viện form hay UI khác
