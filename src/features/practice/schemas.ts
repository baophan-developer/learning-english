import * as yup from "yup";

export const answerSchema = yup.object({
	answer: yup.string().trim().required("Vui lòng nhập câu trả lời"),
});

export type AnswerFormValues = yup.InferType<typeof answerSchema>;
