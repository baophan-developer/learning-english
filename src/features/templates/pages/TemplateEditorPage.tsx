import { useEffect, useMemo, useRef, useState } from "react";
import { FormProvider, useWatch, type SubmitErrorHandler } from "react-hook-form";
import { FiEye, FiSave } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
    createEmptyQuestion,
    DEFAULT_POINTS,
    formatPoints,
    isActiveQuestionType,
    MAX_POINTS,
    MIN_POINTS,
    POINTS_STEP,
    QuestionTypePicker,
    questionTypeList,
} from "@/features/exercises";
import type { ActiveQuestionType, Question } from "@/features/exercises";
import {
    Button,
    Card,
    Modal,
    NumberStepper,
    PageHeader,
    useToastStore,
} from "@/shared/components/ui";
import { createId } from "@/shared/lib/id";
import { ROUTES } from "@/app/router/routes";
import { useQuestionBuilderForm } from "../hooks/useQuestionBuilderForm";
import { useEditorStats } from "../hooks/useEditorStats";
import { useTemplateDraft } from "../hooks/useTemplateDraft";
import { useTemplateForm } from "../hooks/useTemplateForm";
import { useTemplateDraftStore } from "../store/useTemplateDraftStore";
import { useTemplateStore } from "../store/useTemplateStore";
import type {
    Template,
    TemplateDraft,
    TemplateDraftKey,
    TemplateFormValues,
} from "../types";
import { DraftRestoreDialog } from "../components/DraftRestoreDialog";
import { KnowledgePanel } from "../components/KnowledgePanel";
import { QuestionBuilder } from "../components/QuestionBuilder";
import { QuestionList } from "../components/QuestionList";

interface TemplateEditorPageProps {
    template?: Template;
}

interface ConfirmState {
    title: string;
    description: string;
    confirmLabel: string;
    destructive?: boolean;
    onConfirm: () => void;
}

function valuesFromTemplate(template?: Template): TemplateFormValues {
    return template
        ? {
              title: template.title,
              description: template.description ?? "",
              level: template.level,
              status: template.status,
              knowledge: template.knowledge,
              questions: template.questions,
          }
        : {
              title: "",
              description: "",
              level: undefined,
              status: "published",
              knowledge: "",
              questions: [],
          };
}

function valuesFromDraft(draft: TemplateDraft): TemplateFormValues {
    return {
        title: draft.title,
        description: draft.description ?? "",
        level: draft.level,
        status: draft.status ?? "published",
        knowledge: draft.knowledge,
        questions: draft.questions,
    };
}

export function TemplateEditorPage({ template }: TemplateEditorPageProps) {
    const navigate = useNavigate();
    const initialValues = useMemo(() => valuesFromTemplate(template), [template]);
    const draftKey: TemplateDraftKey = template?.id ?? "new";
    const form = useTemplateForm(initialValues);
    const title = useWatch({ control: form.control, name: "title" });
    const description = useWatch({
        control: form.control,
        name: "description",
    });
    const knowledge = useWatch({ control: form.control, name: "knowledge" });
    const level = useWatch({ control: form.control, name: "level" });
    const status = useWatch({ control: form.control, name: "status" });
    const questionsValue = useWatch({
        control: form.control,
        name: "questions",
    });
    const currentValues = useMemo<TemplateFormValues>(
        () => ({
            title: title ?? "",
            description: description ?? "",
            level,
            status: status ?? "published",
            knowledge: knowledge ?? "",
            questions: questionsValue ?? [],
        }),
        [description, knowledge, level, questionsValue, status, title],
    );
    const [draftBaseline, setDraftBaseline] = useState(initialValues);
    const draftStatus = useTemplateDraft({
        key: draftKey,
        values: currentValues,
        baseline: draftBaseline,
    });
    const [draftCandidate] = useState(
        () => useTemplateDraftStore.getState().drafts[draftKey] ?? null,
    );
    const canRestoreDraft =
        draftCandidate !== null &&
        (!template ||
            Date.parse(draftCandidate.savedAt) > Date.parse(template.updatedAt));
    const [restoreDismissed, setRestoreDismissed] = useState(false);
    const removeDraft = useTemplateDraftStore((state) => state.removeDraft);
    const showToast = useToastStore((state) => state.showToast);
    const questions = currentValues.questions;
    const editorStats = useEditorStats(currentValues.knowledge);
    const [selectedType, setSelectedType] =
        useState<ActiveQuestionType>("multiple-choice");
    const builderForm = useQuestionBuilderForm(selectedType);
    const builderValues = useWatch({ control: builderForm.control });
    const [builderBaseline, setBuilderBaseline] = useState<Question>(() =>
        builderForm.getValues(),
    );
    const builderIsDirty =
        JSON.stringify(builderValues) !== JSON.stringify(builderBaseline);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [confirmState, setConfirmState] = useState<ConfirmState | null>(null);
    const [saveErrors, setSaveErrors] = useState<string[]>([]);
    const [moveAnnouncement, setMoveAnnouncement] = useState("");
    const builderCardRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (draftCandidate && !canRestoreDraft) {
            try {
                removeDraft(draftKey);
            } catch (error) {
                showToast({
                    variant: "error",
                    message:
                        error instanceof Error
                            ? error.message
                            : "Không thể xóa bản nháp cũ.",
                });
            }
            return;
        }
    }, [canRestoreDraft, draftCandidate, draftKey, removeDraft, showToast]);
    const restoreDialogOpen = canRestoreDraft && !restoreDismissed;

    const replaceQuestions = (nextQuestions: Question[]) => {
        form.setValue("questions", nextQuestions, {
            shouldDirty: true,
            shouldValidate: true,
        });
    };

    const focusQuestionPrompt = () => {
        window.requestAnimationFrame(() => {
            document.getElementById("question-prompt")?.focus();
        });
    };

    const resetBuilder = (type = selectedType) => {
        const emptyQuestion = createEmptyQuestion(type);
        setBuilderBaseline(emptyQuestion);
        builderForm.reset(emptyQuestion);
        setEditingIndex(null);
    };

    const selectQuestionType = (type: ActiveQuestionType) => {
        if (type === selectedType) return;
        const changeType = () => {
            setSelectedType(type);
            resetBuilder(type);
        };
        if (builderIsDirty) {
            setConfirmState({
                title: "Đổi dạng bài tập?",
                description: "Đổi dạng sẽ xóa nội dung đang soạn. Tiếp tục?",
                confirmLabel: "Đổi dạng",
                destructive: true,
                onConfirm: changeType,
            });
            return;
        }
        changeType();
    };

    const loadQuestionForEdit = (index: number) => {
        const question = questions[index];
        if (!question || !isActiveQuestionType(question.type)) return;
        setSelectedType(question.type);
        setBuilderBaseline(question);
        builderForm.reset(question);
        setEditingIndex(index);
        window.requestAnimationFrame(() => {
            builderCardRef.current?.scrollIntoView?.({
                behavior: "smooth",
                block: "nearest",
            });
            document.getElementById("question-prompt")?.focus();
        });
    };

    const requestEditQuestion = (index: number) => {
        if (builderIsDirty) {
            setConfirmState({
                title: "Bỏ nội dung đang soạn?",
                description: "Nội dung chưa lưu sẽ bị thay thế khi mở câu hỏi khác.",
                confirmLabel: "Tiếp tục sửa",
                destructive: true,
                onConfirm: () => loadQuestionForEdit(index),
            });
            return;
        }
        loadQuestionForEdit(index);
    };

    const saveQuestion = (question: Question) => {
        const nextQuestions = [...questions];
        if (editingIndex === null) {
            nextQuestions.push(question);
            replaceQuestions(nextQuestions);
            showToast({
                variant: "success",
                message: `Đã thêm câu ${nextQuestions.length}`,
            });
        } else {
            const existing = nextQuestions[editingIndex];
            if (!existing) return;
            nextQuestions[editingIndex] = {
                ...question,
                id: existing.id,
            };
            replaceQuestions(nextQuestions);
            showToast({
                variant: "success",
                message: `Đã cập nhật câu hỏi ${editingIndex + 1}`,
            });
        }
        resetBuilder();
        focusQuestionPrompt();
    };

    const requestDeleteQuestion = (index: number) => {
        setConfirmState({
            title: `Xóa câu ${index + 1}?`,
            description: "Thao tác này không thể hoàn tác.",
            confirmLabel: "Xóa câu hỏi",
            destructive: true,
            onConfirm: () => {
                const nextQuestions = questions.filter(
                    (_, questionIndex) => questionIndex !== index,
                );
                replaceQuestions(nextQuestions);
                if (editingIndex === index) resetBuilder();
                else if (editingIndex !== null && editingIndex > index) {
                    setEditingIndex(editingIndex - 1);
                }
                window.requestAnimationFrame(() => {
                    const focusIndex = Math.min(index, nextQuestions.length - 1);
                    const target = nextQuestions[focusIndex];
                    document
                        .getElementById(
                            target
                                ? `question-list-edit-${target.id}`
                                : "question-list-heading",
                        )
                        ?.focus();
                });
            },
        });
    };

    const moveQuestion = (index: number, direction: -1 | 1) => {
        const destination = index + direction;
        if (destination < 0 || destination >= questions.length) return;
        const nextQuestions = [...questions];
        [nextQuestions[index], nextQuestions[destination]] = [
            nextQuestions[destination],
            nextQuestions[index],
        ];
        replaceQuestions(nextQuestions);
        if (editingIndex === index) setEditingIndex(destination);
        else if (editingIndex === destination) setEditingIndex(index);
        setMoveAnnouncement(`Đã chuyển câu hỏi đến vị trí ${destination + 1}`);
    };

    const onInvalid: SubmitErrorHandler<TemplateFormValues> = (errors) => {
        const nextErrors = ["Vui lòng kiểm tra lại các trường được đánh dấu"];
        if (typeof errors.questions?.message === "string") {
            nextErrors.push(errors.questions.message);
        }
        setSaveErrors(nextErrors);
        if (errors.title) form.setFocus("title");
        else if (errors.questions) {
            document.getElementById("question-list-heading")?.focus();
        }
    };

    const saveTemplate = async (valuesToSave: TemplateFormValues) => {
        setSaveErrors([]);
        if (valuesToSave.status === "published" && valuesToSave.questions.length === 0) {
            const message = "Template cần ít nhất 1 câu hỏi";
            setSaveErrors([message]);
            document.getElementById("question-list-heading")?.focus();
            return;
        }
        const now = new Date().toISOString();
        const savedTemplate: Template = template
            ? {
                  ...valuesToSave,
                  id: template.id,
                  createdAt: template.createdAt,
                  updatedAt: now,
              }
            : {
                  ...valuesToSave,
                  id: createId(),
                  createdAt: now,
                  updatedAt: now,
              };

        try {
            if (template) {
                useTemplateStore.getState().updateTemplate(template.id, savedTemplate);
            } else {
                useTemplateStore.getState().addTemplate(savedTemplate);
            }
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Không thể lưu template. Hãy thử lại.";
            setSaveErrors([message]);
            showToast({ variant: "error", message });
            return;
        }

        try {
            removeDraft(draftKey);
        } catch (error) {
            showToast({
                variant: "warning",
                message:
                    error instanceof Error
                        ? `Template đã lưu nhưng không thể xóa bản nháp: ${error.message}`
                        : "Template đã lưu nhưng không thể xóa bản nháp.",
            });
        }
        showToast({ variant: "success", message: "Đã lưu template" });
        await navigate(ROUTES.templateEdit(savedTemplate.id), {
            replace: !template,
        });
    };

    const restoreDraft = () => {
        if (!draftCandidate || !canRestoreDraft) return;
        const restoredValues = valuesFromDraft(draftCandidate);
        form.reset(restoredValues);
        setDraftBaseline(restoredValues);
        setRestoreDismissed(true);
    };

    const discardDraft = () => {
        try {
            removeDraft(draftKey);
            setRestoreDismissed(true);
        } catch (error) {
            showToast({
                variant: "error",
                message:
                    error instanceof Error ? error.message : "Không thể xóa bản nháp.",
            });
        }
    };

    const builderPoints = useWatch({
        control: builderForm.control,
        name: "points",
    });

    return (
        <FormProvider {...form}>
            <form
                noValidate
                onSubmit={form.handleSubmit(saveTemplate, onInvalid)}
                className="grid gap-section"
            >
                <PageHeader
                    title={
                        template
                            ? "Chỉnh sửa template bài tập"
                            : "Khởi tạo template bài tập"
                    }
                    description="Biên soạn kiến thức nền tảng bên trái và thiết lập các dạng bài tập tương ứng bên phải."
                    actions={
                        <>
                            <Button type="button" variant="outline" disabled>
                                <FiEye aria-hidden="true" />
                                Xem trước
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                loading={form.formState.isSubmitting}
                                onClick={() => {
                                    form.setValue("status", "draft");
                                    void form.handleSubmit(saveTemplate, onInvalid)();
                                }}
                            >
                                <FiSave aria-hidden="true" />
                                Lưu bản nháp
                            </Button>
                            <Button
                                type="submit"
                                loading={form.formState.isSubmitting}
                                aria-busy={form.formState.isSubmitting}
                                onClick={() => form.setValue("status", "published")}
                            >
                                <FiSave aria-hidden="true" />
                                Lưu template
                            </Button>
                        </>
                    }
                />
                {saveErrors.length > 0 && (
                    <div
                        role="alert"
                        className="grid gap-gutter-xs text-body-md text-error"
                    >
                        {saveErrors.map((error) => (
                            <p key={error}>{error}</p>
                        ))}
                    </div>
                )}
                <div className="grid items-start gap-gutter-lg lg:grid-cols-2">
                    <KnowledgePanel
                        control={form.control}
                        draftStatus={draftStatus}
                        wordCount={editorStats.wordCount}
                        language={editorStats.language}
                    />
                    <div className="grid items-start gap-section">
                        <Card className="grid gap-gutter-lg">
                            <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
                                <h2 className="text-title-lg text-on-surface">
                                    Tạo bài tập
                                </h2>
                                <span className="rounded-full bg-secondary-container px-gutter-sm py-gutter-xs text-label-sm text-on-secondary-container">
                                    {questionTypeList.length} dạng bài tập
                                </span>
                            </div>
                            <QuestionTypePicker
                                value={selectedType}
                                onChange={selectQuestionType}
                            />
                            <section
                                ref={builderCardRef}
                                onBlurCapture={() => {
                                    void builderForm.trigger();
                                }}
                                className="grid gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-low p-gutter-lg"
                                aria-label="Thẻ soạn câu hỏi"
                            >
                                <FormProvider {...builderForm}>
                                    <QuestionBuilder type={selectedType} />
                                </FormProvider>
                                <div className="grid gap-gutter-md border-t border-outline-variant pt-gutter-md sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                                    <div className="flex flex-wrap items-end gap-gutter-md">
                                        <p className="pb-gutter-sm text-body-md text-on-surface">
                                            {editingIndex === null
                                                ? "Điểm mặc định:"
                                                : "Điểm câu này:"}{" "}
                                            <span className="font-semibold">
                                                {formatPoints(
                                                    builderPoints ?? DEFAULT_POINTS,
                                                )}
                                            </span>
                                        </p>
                                        <NumberStepper
                                            label="Điểm"
                                            value={builderPoints}
                                            min={MIN_POINTS}
                                            max={MAX_POINTS}
                                            step={POINTS_STEP}
                                            className="max-w-52"
                                            inputClassName="min-h-10"
                                            onValueChange={(nextPoints) => {
                                                if (nextPoints !== undefined) {
                                                    builderForm.setValue(
                                                        "points",
                                                        nextPoints,
                                                        {
                                                            shouldDirty: true,
                                                            shouldValidate: true,
                                                        },
                                                    );
                                                }
                                            }}
                                        />
                                    </div>
                                    <div className="flex flex-wrap justify-end gap-gutter-sm">
                                        {editingIndex !== null && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => resetBuilder()}
                                            >
                                                Hủy sửa
                                            </Button>
                                        )}
                                        <Button
                                            type="button"
                                            disabled={!builderForm.formState.isValid}
                                            onClick={() => {
                                                void builderForm.handleSubmit(
                                                    saveQuestion,
                                                )();
                                            }}
                                        >
                                            {editingIndex === null
                                                ? "+ Thêm vào template"
                                                : "Cập nhật câu hỏi"}
                                        </Button>
                                    </div>
                                </div>
                            </section>
                        </Card>
                        <QuestionList
                            questions={questions}
                            selectedIndex={editingIndex}
                            onEdit={requestEditQuestion}
                            onDelete={requestDeleteQuestion}
                            onMove={moveQuestion}
                        />
                    </div>
                </div>
                <p className="sr-only" aria-live="polite">
                    {moveAnnouncement}
                </p>
            </form>
            <DraftRestoreDialog
                open={restoreDialogOpen && canRestoreDraft}
                savedAt={draftCandidate?.savedAt ?? ""}
                onRestore={restoreDraft}
                onDiscard={discardDraft}
            />
            <Modal
                open={confirmState !== null}
                onClose={() => setConfirmState(null)}
                title={confirmState?.title ?? ""}
                description={confirmState?.description}
                confirm={
                    confirmState
                        ? {
                              label: confirmState.confirmLabel,
                              destructive: confirmState.destructive,
                              onConfirm: confirmState.onConfirm,
                          }
                        : undefined
                }
            >
                {confirmState?.destructive
                    ? "Thao tác này sẽ loại bỏ nội dung đang có."
                    : "Bạn có chắc chắn muốn tiếp tục?"}
            </Modal>
        </FormProvider>
    );
}
