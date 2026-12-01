import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

interface ModalFooterProps {
	children: ReactNode;
	className?: string;
}

/**
 * Vùng chứa các nút hành động ở cuối Modal.
 * Cho phép tinh chỉnh class bằng cn() mà không phá layout mặc định.
 */
export function ModalFooter({ children, className }: ModalFooterProps) {
	return (
		<div
			className={cn(
				"flex justify-end gap-2 border-t border-slate-200 px-5 py-4 dark:border-slate-700",
				className,
			)}
		>
			{children}
		</div>
	);
}
