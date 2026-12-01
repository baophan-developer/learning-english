import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";

interface ModalBodyProps {
	children: ReactNode;
	className?: string;
}

/**
 * Vùng nội dung cuộn được bên trong Modal.
 * Không làm cuộn toàn trang khi nội dung dài.
 */
export function ModalBody({ children, className }: ModalBodyProps) {
	return (
		<div
			className={cn(
				"overflow-y-auto px-5 py-4 text-slate-700 dark:text-slate-200",
				className,
			)}
		>
			{children}
		</div>
	);
}
