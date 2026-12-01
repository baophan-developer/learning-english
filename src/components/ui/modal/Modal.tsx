import { ModalRoot, type ModalRootProps } from "./ModalRoot";

/**
 * Compound component Modal để tái sử dụng header, body và footer.
 * Import qua Modal.* thay vì import các thành phần riêng lẻ.
 */
export { ModalRoot };

export function Modal(props: ModalRootProps) {
	return <ModalRoot {...props} />;
}

export type { ModalRootProps };
