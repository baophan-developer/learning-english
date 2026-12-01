import {yupResolver} from "@hookform/resolvers/yup";
import {useForm, useWatch} from "react-hook-form";
import {Form} from "../../../components/ui/form";
import {Button} from "../../../components/ui/button";
import type {Lesson} from "../../lessons";
import {lessonSchema, type LessonFormValues} from "../schemas";

interface LessonFormProps {
	lessons: Lesson[];
	onAdd: (title: string) => string;
}

/**
 * Form tạo bài học mới và cảnh báo tên trùng lặp.
 * Component này chỉ phụ trách form, không trực tiếp gọi store.
 */
export function LessonForm({lessons, onAdd}: LessonFormProps) {
	const form = useForm<LessonFormValues>({
		resolver: yupResolver(lessonSchema),
		defaultValues: {title: ""},
	});
	const title = useWatch({control: form.control, name: "title"}) ?? "";
	const trimmedTitle = title.trim();
	const duplicateTitle =
		trimmedTitle.length > 0 &&
		lessons.some(
			(lesson) => lesson.title.toLowerCase() === trimmedTitle.toLowerCase(),
		);

	function handleSubmit(values: LessonFormValues) {
		const id = onAdd(values.title.trim());
		if (!id) {
			return;
		}

		form.reset({title: ""});
		window.setTimeout(() => form.setFocus("title"), 0);
	}

	return (
		<Form.FormContainer
			form={form}
			onSubmit={handleSubmit}
			className='lesson-create-form'
		>
			<Form.TextField<LessonFormValues>
				name='title'
				label='Tên bài học'
				placeholder='Ví dụ: Gia đình'
				endElement={
					<Button
						type='submit'
						variant='primary'
						className='lesson-create-submit'
					>
						Tạo bài học
					</Button>
				}
			/>
			{duplicateTitle ? (
				<p className='field-warning' id='lesson-title-warning' role='status'>
					Tên bài học này đã tồn tại; bạn vẫn có thể tạo bài học.
				</p>
			) : null}
		</Form.FormContainer>
	);
}
