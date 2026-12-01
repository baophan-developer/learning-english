import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import {
	Controller,
	useFormContext,
	type FieldValues,
	type Path,
} from "react-hook-form";
import { FieldWrapper } from "./FieldWrapper";
import type { BaseFieldProps } from "./types";

interface TextFieldProps<T extends FieldValues>
	extends
		BaseFieldProps,
		Omit<
			InputHTMLAttributes<HTMLInputElement>,
			"name" | "defaultValue" | "value"
		> {
	name: Path<T>;
		startElement?: ReactNode;
		endElement?: ReactNode;
}

/**
 * Text input dùng Controller của React Hook Form.
 * Tự lấy lỗi, label, aria-invalid và aria-describedby từ form context.
 */
export function TextField<T extends FieldValues>({
	name,
	label,
	helperText,
	id,
	startElement,
	endElement,
	...inputProps
}: TextFieldProps<T>) {
	const { control } = useFormContext<T>();
	const autoId = useId();
	const inputId = id ?? autoId;

	return (
		<Controller
			name={name}
			control={control}
			render={({ field, fieldState }) => {
				const error = fieldState.error?.message;
				const describedBy = error
					? `${inputId}-error`
					: helperText
						? `${inputId}-helper`
						: undefined;

				return (
					<FieldWrapper
						id={inputId}
						label={label}
						helperText={helperText}
						error={error}
					>
						<div
							className={[
								"text-field-control",
								startElement ? "text-field-control-with-start" : "",
								endElement ? "text-field-control-with-end" : "",
							]
								.filter(Boolean)
								.join(" ")}
						>
							{startElement ? (
								<span className="text-field-start-element">
									{startElement}
								</span>
							) : null}
							<input
								{...inputProps}
								{...field}
								id={inputId}
								value={field.value ?? ""}
								aria-invalid={Boolean(error)}
								aria-describedby={describedBy}
							/>
							{endElement ? (
								<span className="text-field-end-element">
									{endElement}
								</span>
							) : null}
						</div>
					</FieldWrapper>
				);
			}}
		/>
	);
}
