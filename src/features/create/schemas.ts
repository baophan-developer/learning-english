import * as yup from "yup";

export const lessonSchema = yup.object({
	title: yup.string().trim().required("Vui lòng nhập tên bài học"),
});

export type LessonFormValues = yup.InferType<typeof lessonSchema>;

export const pairSchema = yup.object({
	vietnamese: yup.string().trim().required("Vui lòng nhập câu tiếng Việt"),
	english: yup.string().trim().required("Vui lòng nhập câu tiếng Anh"),
});

export type PairFormValues = yup.InferType<typeof pairSchema>;
