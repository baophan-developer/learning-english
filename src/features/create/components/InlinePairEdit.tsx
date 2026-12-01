import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Form } from "../../../components/ui/form";
import { Button } from "../../../components/ui/button";
import type { SentencePair } from "../../lessons";
import { pairSchema, type PairFormValues } from "../schemas";

interface InlinePairEditProps {
	pair: SentencePair;
	onUpdate: (
		pairId: string,
		pair: Omit<SentencePair, "id">,
	) => void;
	onCancel: () => void;
}

/**
 * Form sửa một cặp câu inline dùng cùng PairFormValues và compound Form.
 * Reset với dữ liệu cặp câu hiện tại khi form được mở.
 */
export function InlinePairEdit({
	pair,
	onUpdate,
	onCancel,
}: InlinePairEditProps) {
	const form = useForm<PairFormValues>({
		resolver: yupResolver(pairSchema),
		defaultValues: {
			vietnamese: pair.vietnamese,
			english: pair.english,
		},
	});

	function handleSubmit(values: PairFormValues) {
		onUpdate(pair.id, {
			vietnamese: values.vietnamese.trim(),
			english: values.english.trim(),
		});
		onCancel();
	}

	return (
		<Form.FormContainer
			form={form}
			onSubmit={handleSubmit}
			className="pair-edit-form"
		>
			<Form.TextField<PairFormValues>
				name="vietnamese"
				label="Câu tiếng Việt"
				autoFocus
			/>
			<Form.TextField<PairFormValues>
				name="english"
				label="Câu tiếng Anh (đáp án)"
			/>
			<div className="item-actions">
				<Button type="submit" variant="primary">
					Lưu
				</Button>
				<Button type="button" variant="secondary" onClick={onCancel}>
					Hủy
				</Button>
			</div>
		</Form.FormContainer>
	);
}
