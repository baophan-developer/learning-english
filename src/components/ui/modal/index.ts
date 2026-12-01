import { Modal } from "./Modal";
import { ModalHeader } from "./ModalHeader";
import { ModalBody } from "./ModalBody";
import { ModalFooter } from "./ModalFooter";

export const ModalCompound = Object.assign(Modal, {
	Header: ModalHeader,
	Body: ModalBody,
	Footer: ModalFooter,
});

export { ModalCompound as Modal };
export type { ModalRootProps } from "./ModalRoot";
