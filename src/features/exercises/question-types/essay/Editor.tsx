import { TextareaField } from "@/shared/components/form";
import { useFormContext } from "react-hook-form";
import type { EssayQuestion } from "../../types";

export function EssayEditor() {
    const { control } = useFormContext<EssayQuestion>();

    return (
        <TextareaField<EssayQuestion>
            control={control}
            name="sampleAnswer"
            label="Đáp án mẫu"
            description="Người học sẽ tự đối chiếu câu trả lời với đáp án này."
            required
            rows={4}
        />
    );
}
