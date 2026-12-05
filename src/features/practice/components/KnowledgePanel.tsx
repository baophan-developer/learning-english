import { FiBookOpen } from "react-icons/fi";
import { RichTextViewer } from "@/shared/components/rich-text/RichTextViewer";
import { Accordion, Badge, Card, EmptyState } from "@/shared/components/ui";
import type { Template } from "@/features/templates";

function KnowledgeContent({ template }: { template: Template }) {
    return (
        <Card className="grid gap-gutter-md">
            <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                <h2 className="flex items-center gap-gutter-sm text-title-lg text-on-surface">
                    <FiBookOpen aria-hidden="true" className="size-5 text-primary" />
                    Kiến thức bài học
                </h2>
                <Badge variant="secondary">Tài liệu tham khảo</Badge>
            </header>
            {template.knowledge.trim() ? (
                <RichTextViewer html={template.knowledge} />
            ) : (
                <EmptyState
                    title="Bài học này chưa có phần kiến thức."
                    className="p-gutter-md"
                />
            )}
        </Card>
    );
}

export function KnowledgePanel({ template }: { template: Template }) {
    return (
        <>
            <div className="lg:hidden">
                <Accordion
                    label="Kiến thức bài học"
                    items={[
                        {
                            value: "knowledge",
                            title: "Xem kiến thức",
                            content: <KnowledgeContent template={template} />,
                        },
                    ]}
                />
            </div>
            <div className="hidden lg:sticky lg:top-4 lg:block lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto">
                <KnowledgeContent template={template} />
            </div>
        </>
    );
}
