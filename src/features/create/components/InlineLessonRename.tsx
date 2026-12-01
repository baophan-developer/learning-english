import {yupResolver} from "@hookform/resolvers/yup";
import {useForm} from "react-hook-form";
import {Form} from "../../../components/ui/form";
import {lessonSchema, type LessonFormValues} from "../schemas";
import {Button} from "../../../components/ui/button";

interface InlineLessonRenameProps {
	lessonId: string;
	title: string;
	onRename: (lessonId: string, title: string) => void;
	onCancel: () => void;
}

/**
 * Form đổi tên bài học inline dùng cùng LessonFormValues và compound Form.
 * Mở lại form với defaultValues từ bài học hiện tại.
 */
export function InlineLessonRename({
	lessonId,
	title,
	onRename,
	onCancel,
}: InlineLessonRenameProps) {
	const form = useForm<LessonFormValues>({
		resolver: yupResolver(lessonSchema),
		defaultValues: {title},
	});

	function handleSubmit(values: LessonFormValues) {
		onRename(lessonId, values.title.trim());
		onCancel();
	}

	return (
		<Form.FormContainer form={form} onSubmit={handleSubmit} className='inline-rename'>
			<Form.TextField<LessonFormValues>
				name='title'
				label='Tên bài học'
				autoFocus
			/>
			<Button type='submit'>Lưu</Button>
			<Button type='button' onClick={onCancel}>
				Hủy
			</Button>
		</Form.FormContainer>
	);
}
