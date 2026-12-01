import type { ReactNode } from "react";

interface FieldWrapperProps {
	id: string;
	label: string;
	helperText?: string;
	error?: string;
	children: ReactNode;
}

/**
 * Bọc chung label, helper text và thông báo lỗi cho các form field.
 * Dùng bên trong TextField, không import trực tiếp từ feature.
 */
export function FieldWrapper({
	id,
	label,
	helperText,
	error,
	children,
}: FieldWrapperProps) {
	return (
		<div className="field-group">
			<label htmlFor={id}>{label}</label>
			{children}
			{helperText && !error ? (
				<p className="field-helper" id={`${id}-helper`}>
					{helperText}
				</p>
			) : null}
			{error ? (
				<p className="field-error" id={`${id}-error`} role="alert">
					{error}
				</p>
			) : null}
		</div>
	);
}
