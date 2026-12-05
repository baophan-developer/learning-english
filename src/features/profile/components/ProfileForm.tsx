import { useImperativeHandle, useRef, type FocusEventHandler, type Ref } from "react";
import { Controller, useForm, type FieldErrors } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { FiArrowRight } from "react-icons/fi";
import { Button, InputField, RadioCard } from "@/shared/components/ui";
import { ROLE_OPTIONS, DEFAULT_ROLE } from "../constants";
import { normalizeName } from "../lib/normalizeName";
import { profileFormSchema } from "../schema";
import type { ProfileFormValues } from "../types";

export interface ProfileFormProps {
    defaultValues: ProfileFormValues;
    onSubmit: (values: ProfileFormValues) => void | Promise<void>;
    submitLabel: string;
    onCancel?: () => void;
    submitDisabled?: boolean;
    ref?: Ref<HTMLInputElement>;
}

export function ProfileForm({
    defaultValues,
    onCancel,
    onSubmit,
    ref: focusRef,
    submitDisabled = false,
    submitLabel,
}: ProfileFormProps) {
    const internalNameRef = useRef<HTMLInputElement>(null);
    const {
        control,
        formState: { errors, isDirty, isSubmitting },
        handleSubmit,
        register,
        setFocus,
        setValue,
    } = useForm<ProfileFormValues>({
        defaultValues: {
            name: defaultValues.name,
            role: defaultValues.role ?? DEFAULT_ROLE,
        },
        mode: "onTouched",
        reValidateMode: "onChange",
        resolver: yupResolver(profileFormSchema),
    });
    useImperativeHandle(focusRef, () => internalNameRef.current!, []);
    const nameField = register("name");

    const handleInvalid = (formErrors: FieldErrors<ProfileFormValues>) => {
        setFocus(formErrors.name ? "name" : "role");
    };

    const handleNameBlur: FocusEventHandler<HTMLInputElement> = (event) => {
        nameField.onBlur(event);
        const normalized = normalizeName(event.currentTarget.value);
        if (normalized !== event.currentTarget.value) {
            setValue("name", normalized, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
            });
        }
    };

    return (
        <form
            noValidate
            onSubmit={handleSubmit(onSubmit, handleInvalid)}
            className="grid gap-gutter-lg"
        >
            <InputField
                {...nameField}
                ref={(node) => {
                    nameField.ref(node);
                    internalNameRef.current = node;
                }}
                id="profile-name"
                label="Tên người dùng"
                placeholder="Ví dụ: Minh Thư, Nguyễn Văn An…"
                autoComplete="name"
                aria-required="true"
                required
                onBlur={handleNameBlur}
                error={errors.name?.message}
            />

            <Controller
                control={control}
                name="role"
                render={({ field, fieldState }) => (
                    <RadioCard
                        ref={field.ref}
                        name={field.name}
                        label="Chọn chức vụ của bạn"
                        options={ROLE_OPTIONS}
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={fieldState.error?.message}
                        required
                    />
                )}
            />

            <div className="flex flex-col-reverse gap-gutter-sm border-t border-outline-variant pt-gutter-md sm:flex-row sm:justify-end">
                {onCancel && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        className="w-full sm:w-auto"
                    >
                        Hủy
                    </Button>
                )}
                <Button
                    type="submit"
                    loading={isSubmitting}
                    disabled={submitDisabled || (Boolean(onCancel) && !isDirty)}
                    aria-busy={isSubmitting}
                    className="w-full sm:w-auto"
                >
                    {submitLabel}
                    {!onCancel && <FiArrowRight aria-hidden="true" className="size-4" />}
                </Button>
            </div>
        </form>
    );
}
