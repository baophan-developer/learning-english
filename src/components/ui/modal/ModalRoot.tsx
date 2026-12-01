import {useEffect, useId, useRef, type ReactNode} from "react";
import {createPortal} from "react-dom";
import {cn} from "../../../lib/cn";
import {ModalContext} from "./modalContext";

export interface ModalRootProps {
	open: boolean;
	onClose: () => void;
	size?: "sm" | "md" | "lg";
	closeOnOverlayClick?: boolean;
	closeOnEsc?: boolean;
	children: ReactNode;
	className?: string;
}

/**
 * Root của Modal render qua Portal, quản lý overlay, scroll lock và focus.
 * Chọn div role=dialog để kiểm soát focus trap nhất quán trên mọi trình duyệt.
 */
export function ModalRoot({
	open,
	onClose,
	size = "md",
	closeOnOverlayClick = true,
	closeOnEsc = true,
	children,
	className,
}: ModalRootProps) {
	const titleId = useId();
	const dialogRef = useRef<HTMLDivElement>(null);
	const previouslyFocusedRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!open) {
			return;
		}

		previouslyFocusedRef.current =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		dialogRef.current?.focus();

		return () => {
			document.body.style.overflow = previousOverflow;
			previouslyFocusedRef.current?.focus();
		};
	}, [open]);

	useEffect(() => {
		if (!open || !closeOnEsc) {
			return;
		}

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				event.preventDefault();
				onClose();
			}
		}

		document.addEventListener("keydown", handleKeyDown);
		return () => document.removeEventListener("keydown", handleKeyDown);
	}, [closeOnEsc, onClose, open]);

	function handleDialogKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
		if (event.key !== "Tab" || !dialogRef.current) {
			return;
		}

		const focusableElements = Array.from(
			dialogRef.current.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
			),
		).filter((element) => !element.hasAttribute("hidden"));

		if (focusableElements.length === 0) {
			event.preventDefault();
			dialogRef.current.focus();
			return;
		}

		const firstElement = focusableElements[0];
		const lastElement = focusableElements[focusableElements.length - 1];

		if (event.shiftKey && document.activeElement === firstElement) {
			event.preventDefault();
			lastElement.focus();
		} else if (!event.shiftKey && document.activeElement === lastElement) {
			event.preventDefault();
			firstElement.focus();
		}
	}

	if (!open) {
		return null;
	}

	const sizeClassName = {
		sm: "max-w-sm",
		md: "max-w-md",
		lg: "max-w-lg",
	};

	return createPortal(
		<ModalContext.Provider value={{titleId, onClose}}>
			<div
				className='fixed inset-0 z-50 flex items-center justify-center px-4 py-6'
				onMouseDown={(event) => {
					if (closeOnOverlayClick && event.target === event.currentTarget) {
						onClose();
					}
				}}
			>
				<div className='absolute inset-0 bg-slate-950/50' aria-hidden='true' />
				<div
					ref={dialogRef}
					role='dialog'
					aria-modal='true'
					aria-labelledby={titleId}
					tabIndex={-1}
					onKeyDown={handleDialogKeyDown}
					onMouseDown={(event) => event.stopPropagation()}
					className={cn(
						"relative flex max-h-[85vh] w-full flex-col rounded-xl border border-slate-200 bg-white shadow-xl",
						"scale-100 opacity-100 transition duration-200 motion-reduce:transition-none",
						"dark:border-slate-700 dark:bg-slate-900",
						sizeClassName[size],
						className,
					)}
				>
					{children}
				</div>
			</div>
		</ModalContext.Provider>,
		document.body,
	);
}
