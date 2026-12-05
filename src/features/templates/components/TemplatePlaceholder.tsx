import { FiFileText } from "react-icons/fi";
import { EmptyState, PageHeader } from "@/shared/components/ui";

interface TemplatePlaceholderProps {
    title: string;
    description: string;
}

export function TemplatePlaceholder({ description, title }: TemplatePlaceholderProps) {
    return (
        <div className="grid gap-section">
            <PageHeader title={title} description={description} />
            <EmptyState
                icon={FiFileText}
                title="Chưa có nội dung"
                description="Tính năng template sẽ được hoàn thiện ở bước tiếp theo."
            />
        </div>
    );
}
