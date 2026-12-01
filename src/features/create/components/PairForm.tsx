import {yupResolver} from "@hookform/resolvers/yup";
import {useForm} from "react-hook-form";
import {Form} from "../../../components/ui/form";
import {pairSchema, type PairFormValues} from "../schemas";

interface PairFormProps {
	onAdd: (vietnamese: string, english: string) => void;
}

/**
 * Form thêm cặp câu tiếng Việt và tiếng Anh.
 * Sau khi thêm thành công form sẽ reset và focus lại ô tiếng Việt.
 */
export function PairForm({onAdd}: PairFormProps) {
	const form = useForm<PairFormValues>({
		resolver: yupResolver(pairSchema),
		defaultValues: {vietnamese: "", english: ""},
	});

	function handleSubmit(values: PairFormValues) {
		onAdd(values.vietnamese.trim(), values.english.trim());
		form.reset({vietnamese: "", english: ""});
		window.setTimeout(() => form.setFocus("vietnamese"), 0);
	}

	return (
		<Form.FormContainer form={form} onSubmit={handleSubmit} className='pair-form'>
			<Form.TextField<PairFormValues> name='vietnamese' label='Câu tiếng Việt' />
			<Form.TextField<PairFormValues>
				name='english'
				label='Câu tiếng Anh (đáp án)'
			/>
			<button type='submit'>Thêm câu</button>
		</Form.FormContainer>
	);
}
