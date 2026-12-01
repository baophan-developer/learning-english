import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Form } from "../../../components/ui/form";
import { answerSchema, type AnswerFormValues } from "../schemas";

interface AnswerFormProps {
	onSubmit: (answer: string) => void;
}

/**
 * Form nhập câu trả lời với yup validation và auto-focus khi mount.
 * Key theo câu hỏi giúp form được khởi tạo lại khi chuyển câu.
 */
export function AnswerForm({ onSubmit }: AnswerFormProps) {
	const form = useForm<AnswerFormValues>({
		resolver: yupResolver(answerSchema),
		defaultValues: { answer: "" },
	});
	const { setFocus } = form;

	useEffect(() => {
		const focusTimer = window.setTimeout(() => setFocus("answer"), 0);
		return () => window.clearTimeout(focusTimer);
	}, [setFocus]);

	function handleSubmit() {
		const rawAnswer = form.getValues("answer");
		onSubmit(rawAnswer);
	}

	return (
		<Form.FormContainer
			form={form}
			onSubmit={handleSubmit}
			className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-6"
		>
			<Form.TextField<AnswerFormValues>
				name="answer"
				label="Bản dịch tiếng Anh"
				placeholder="Nhập câu trả lời..."
				autoComplete="off"
			/>
			<button
				type="submit"
				className="min-h-11 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none sm:w-auto sm:justify-self-start"
			>
				Kiểm tra
			</button>
		</Form.FormContainer>
	);
}
