import { FiBookOpen } from "react-icons/fi";
import {
    RichTextField,
    TextField,
    TextareaField,
    SelectField,
} from "@/shared/components/form";
import { Badge, Card } from "@/shared/components/ui";
import type { Control } from "react-hook-form";
import { TEXT_STANDARD_LABEL } from "@/features/exercises";
import type { TemplateFormValues } from "../types";
import { DraftStatus } from "./DraftStatus";
import type { DraftStatus as DraftState } from "../hooks/useTemplateDraft";

interface KnowledgePanelProps {
    control: Control<TemplateFormValues>;
    draftStatus: DraftState;
    wordCount: number;
    language: string;
}

function EditorStatus({
    language,
    wordCount,
}: Pick<KnowledgePanelProps, "language" | "wordCount">) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline-variant px-gutter-md py-gutter-sm">
            <span className="text-body-sm text-on-surface-variant">
                {wordCount} từ{language ? ` · ${language}` : ""}
            </span>
            <Badge variant="secondary">{TEXT_STANDARD_LABEL}</Badge>
        </div>
    );
}

export function KnowledgePanel({
    control,
    draftStatus,
    language,
    wordCount,
}: KnowledgePanelProps) {
    return (
        <Card className="grid gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                <h2 className="flex items-center gap-gutter-sm text-title-lg text-on-surface">
                    <FiBookOpen aria-hidden="true" className="size-5 text-primary" />
                    Kiến thức bài học
                </h2>
                <DraftStatus status={draftStatus} />
            </div>
            <TextField<TemplateFormValues>
                control={control}
                name="title"
                label="Tên bài học / Chủ đề"
                placeholder="Ví dụ: Unit 4: Thì Hiện Tại Hoàn Thành"
                required
                maxLength={120}
            />
            <TextareaField<TemplateFormValues>
                control={control}
                name="description"
                label="Mô tả ngắn"
                placeholder="Tóm tắt nội dung hoặc mục tiêu bài học"
                maxLength={200}
            />
            <SelectField<TemplateFormValues>
                control={control}
                name="level"
                label="Cấp độ"
            >
                <option value="">Chưa phân loại</option>
                <option value="basic">Cơ bản (A1-A2)</option>
                <option value="intermediate">Trung bình (B1-B2)</option>
                <option value="advanced">Nâng cao (C1)</option>
            </SelectField>
            <RichTextField<TemplateFormValues>
                control={control}
                name="knowledge"
                label="Kiến thức bài học"
                placeholder="Nhập nội dung kiến thức..."
                toolbar="basic"
                contentClassName="min-h-72"
                status={<EditorStatus language={language} wordCount={wordCount} />}
                className="grid gap-gutter-sm"
            />
        </Card>
    );
}
