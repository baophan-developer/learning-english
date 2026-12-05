import { EmptyState } from "@/shared/components/ui";
import { useParams } from "react-router-dom";
import { useTemplateStore } from "../store/useTemplateStore";
import { TemplateEditorPage } from "./TemplateEditorPage";

export function TemplateEditPage() {
    const { id } = useParams();
    const template = useTemplateStore((state) =>
        state.templates.find((item) => item.id === id),
    );

    if (!template) {
        return (
            <EmptyState
                title="Không tìm thấy template"
                description="Template này không tồn tại hoặc đã bị xóa."
            />
        );
    }

    return <TemplateEditorPage template={template} />;
}
