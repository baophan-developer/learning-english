import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "error";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	loading?: boolean;
	loadingText?: string;
	errorMessage?: string;
	children: ReactNode;
}

/**
 * Button chung cho UI, hỗ trợ biến thể primary, secondary, error và trạng thái loading.
 * Khi errorMessage được truyền, component hiển thị thông báo lỗi có role=alert.
 */
export function Button({
	variant = "secondary",
	loading = false,
	loadingText = "Đang xử lý...",
	errorMessage,
	children,
	disabled,
	type = "button",
	...buttonProps
}: ButtonProps) {
	return (
		<span className="ui-button-wrapper">
			<button
				{...buttonProps}
				type={type}
				className={`ui-button ui-button-${variant}${buttonProps.className ? ` ${buttonProps.className}` : ""}`}
				disabled={disabled || loading}
				aria-busy={loading}
			>
				{loading ? loadingText : children}
			</button>
			{errorMessage ? (
				<span className="field-error" role="alert">
					{errorMessage}
				</span>
			) : null}
		</span>
	);
}
