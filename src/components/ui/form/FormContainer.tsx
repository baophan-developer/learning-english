import type { FormHTMLAttributes, ReactNode } from "react";
import {
	FormProvider,
	type FieldValues,
	type SubmitHandler,
	type UseFormReturn,
} from "react-hook-form";

interface FormContainerProps<T extends FieldValues>
	extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
	form: UseFormReturn<T>;
	onSubmit: SubmitHandler<T>;
	children: ReactNode;
}

/**
 * Container compound component cung cấp form context và xử lý submit.
 * Feature chỉ truyền form từ useForm và callback onSubmit.
 */
export function FormContainer<T extends FieldValues>({
	form,
	onSubmit,
	children,
	...formProps
}: FormContainerProps<T>) {
	return (
		<FormProvider {...form}>
			<form noValidate onSubmit={form.handleSubmit(onSubmit)} {...formProps}>
				{children}
			</form>
		</FormProvider>
	);
}
