import type { ReactNode } from "react";
import { useModalContext } from "./modalContext";

interface ModalHeaderProps {
	children: ReactNode;
}

/**
 * Header của Modal chứa tiêu đề và nút đóng accessibility.
 * Tiêu đề được liên kết với dialog qua context aria-labelledby.
 */
export function ModalHeader({ children }: ModalHeaderProps) {
	const { titleId, onClose } = useModalContext();

	return (
		<div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
			<h2
				id={titleId}
				className="text-lg font-semibold text-slate-900 dark:text-white"
			>
				{children}
			</h2>
			<button
				type="button"
				aria-label="Đóng"
				onClick={onClose}
				className="inline-flex size-9 shrink-0 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white motion-reduce:transition-none"
			>
				<span aria-hidden="true">&times;</span>
			</button>
		</div>
	);
}
