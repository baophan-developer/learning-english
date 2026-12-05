import { useState } from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
    CheckboxGroupField,
    FieldArrayRow,
    FormActions,
    NumberField,
    RadioGroupField,
    RichTextField,
    SelectField,
    SwitchField,
    TextareaField,
    TextField,
} from "@/shared/components/form";
import {
    Autocomplete,
    Accordion,
    Alert,
    Badge,
    Breadcrumb,
    Button,
    Card,
    Chip,
    Checkbox,
    DropdownMenu,
    Divider,
    Drawer,
    EmptyState,
    FileUpload,
    InputField,
    Modal,
    NumberStepper,
    Pagination,
    PageHeader,
    Popover,
    Progress,
    Radio,
    Select,
    Skeleton,
    SidebarNav,
    Spinner,
    Switch,
    Tabs,
    TagInput,
    Tooltip,
    Toolbar,
    Textarea,
    useToastStore,
} from "@/shared/components/ui";

interface FormDemoValues {
    title: string;
    description: string;
    points: number;
    level: string;
    skills: string[];
    questionType: string;
    showHints: boolean;
    knowledge: string;
    answers: { text: string; correct: boolean }[];
}

export function ComponentsDemoPage() {
    const [lessonName, setLessonName] = useState("Từ vựng du lịch");
    const [notes, setNotes] = useState("Mẫu nội dung để xem trước.");
    const [level, setLevel] = useState("beginner");
    const [vocabulary, setVocabulary] = useState("journey");
    const [includeExamples, setIncludeExamples] = useState(true);
    const [questionType, setQuestionType] = useState("single");
    const [showHints, setShowHints] = useState(true);
    const [points, setPoints] = useState(2);
    const [tags, setTags] = useState(["Từ vựng"]);
    const [formStatus, setFormStatus] = useState("Sẵn sàng chỉnh sửa");
    const [demoPage, setDemoPage] = useState(4);
    const [actionNotice, setActionNotice] = useState("Chọn một hành động trong menu.");
    const [showSurfaceModal, setShowSurfaceModal] = useState(false);
    const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
    const [showSurfaceDrawer, setShowSurfaceDrawer] = useState(false);
    const showToast = useToastStore((state) => state.showToast);
    const form = useForm<FormDemoValues>({
        defaultValues: {
            title: "Mẫu bài tập",
            description: "Nội dung nhập liệu bằng React Hook Form.",
            points: 2,
            level: "beginner",
            skills: ["vocabulary"],
            questionType: "single",
            showHints: true,
            knowledge: "<p>Kiến thức bài học mẫu.</p>",
            answers: [{ text: "A sample answer", correct: true }],
        },
    });
    const answerArray = useFieldArray({ control: form.control, name: "answers" });

    return (
        <div className="text-on-background">
            <div className="mx-auto grid max-w-workspace gap-gutter-xl">
                <header className="grid gap-gutter-sm">
                    <p className="text-label-md text-primary">Khu vực review</p>
                    <h1 className="font-sans text-display-md">Thành phần nền tảng</h1>
                    <p className="max-w-3xl text-body-lg text-on-surface-variant">
                        Bản demo tương tác các trường nhập liệu dùng chung. Thay đổi trạng
                        thái để kiểm tra hiển thị, thao tác bàn phím và phản hồi của từng
                        thành phần.
                    </p>
                </header>

                <div className="grid gap-gutter-lg lg:grid-cols-2">
                    <section className="grid content-start gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                        <h2 className="font-sans text-headline-md">
                            Văn bản và lựa chọn
                        </h2>
                        <InputField
                            label="Tên bài học"
                            value={lessonName}
                            onChange={(event) => setLessonName(event.currentTarget.value)}
                            description="Tên này hiển thị trong thư viện bài học."
                        />
                        <Textarea
                            label="Ghi chú"
                            value={notes}
                            onChange={(event) => setNotes(event.currentTarget.value)}
                            maxLength={200}
                        />
                        <Select
                            label="Cấp độ"
                            value={level}
                            onChange={(event) => setLevel(event.currentTarget.value)}
                        >
                            <option value="beginner">Cơ bản</option>
                            <option value="intermediate">Trung cấp</option>
                            <option value="advanced">Nâng cao</option>
                        </Select>
                        <Autocomplete
                            label="Từ vựng gợi ý"
                            value={vocabulary}
                            onChange={(event) => setVocabulary(event.currentTarget.value)}
                            options={[
                                "journey",
                                "journeying",
                                "journal",
                                "journey planner",
                            ]}
                            description="Thử nhập “jour” để xem gợi ý của trình duyệt."
                        />
                        <Checkbox
                            label="Thêm ví dụ minh họa"
                            checked={includeExamples}
                            onChange={(event) =>
                                setIncludeExamples(event.currentTarget.checked)
                            }
                        />
                    </section>

                    <section className="grid content-start gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                        <h2 className="font-sans text-headline-md">Trạng thái và tệp</h2>
                        <Radio
                            name="demo-question-type"
                            label="Dạng câu hỏi"
                            value={questionType}
                            onChange={(event) =>
                                setQuestionType(event.currentTarget.value)
                            }
                            variant="card"
                            options={[
                                {
                                    value: "single",
                                    label: "Một đáp án",
                                    description: "Chọn một lựa chọn đúng.",
                                },
                                {
                                    value: "multiple",
                                    label: "Nhiều đáp án",
                                    description: "Có thể chọn nhiều lựa chọn.",
                                },
                            ]}
                        />
                        <Switch
                            label="Hiển thị gợi ý"
                            checked={showHints}
                            onChange={(event) =>
                                setShowHints(event.currentTarget.checked)
                            }
                            description="Cho phép người học mở gợi ý khi làm bài."
                        />
                        <NumberStepper
                            label="Điểm mỗi câu"
                            min={0}
                            max={10}
                            value={points}
                            onValueChange={(nextPoints) => setPoints(nextPoints ?? 0)}
                        />
                        <TagInput
                            label="Nhãn bài học"
                            value={tags}
                            onChange={setTags}
                            placeholder="Nhập nhãn rồi nhấn Enter"
                            description="Nhấn Enter hoặc dấu phẩy để thêm nhãn."
                        />
                        <FileUpload
                            label="Tệp JSON"
                            description="Chỉ nhận tệp JSON; có thể kéo thả tệp vào vùng chọn."
                        />
                    </section>

                    <section className="grid gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                        <h2 className="font-sans text-headline-md">
                            Hiển thị và phản hồi
                        </h2>
                        <PageHeader
                            headingLevel={2}
                            eyebrow="Template bài tập"
                            title="Từ vựng du lịch"
                            description="Tiêu đề trang cùng hành động chính."
                            actions={<Button>Chỉnh sửa</Button>}
                        />
                        <div className="flex flex-wrap items-center gap-gutter-sm">
                            <Chip variant="primary">Từ vựng</Chip>
                            <Chip variant="secondary">Du lịch</Chip>
                            <Badge variant="primary">2 điểm</Badge>
                            <Badge variant="warning">Đang soạn</Badge>
                        </div>
                        <div className="grid gap-gutter-md lg:grid-cols-2">
                            <Alert variant="info" title="Gợi ý">
                                Hoàn thành kiến thức trước khi bắt đầu bài tập.
                            </Alert>
                            <Alert variant="success" title="Đã lưu">
                                Nội dung template được cập nhật.
                            </Alert>
                        </div>
                        <div className="flex flex-wrap gap-gutter-sm">
                            <Button
                                variant="outline"
                                onClick={() =>
                                    showToast({
                                        variant: "success",
                                        title: "Đã lưu",
                                        message: "Template đã được lưu thành công.",
                                    })
                                }
                            >
                                Hiện thông báo
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() =>
                                    showToast({
                                        variant: "error",
                                        title: "Không thể lưu",
                                        message: "Vui lòng kiểm tra lại nội dung.",
                                    })
                                }
                            >
                                Hiện thông báo lỗi
                            </Button>
                        </div>
                        <div className="grid gap-gutter-lg lg:grid-cols-2">
                            <EmptyState
                                title="Chưa có bài tập"
                                description="Thêm câu hỏi để người học có thể luyện tập."
                                action={<Button variant="outline">Thêm câu hỏi</Button>}
                            />
                            <div className="grid content-start gap-gutter-lg">
                                <div className="grid gap-gutter-sm">
                                    <p className="text-label-lg text-on-surface">
                                        Placeholder tải
                                    </p>
                                    <Skeleton variant="text" lines={3} />
                                    <Skeleton variant="rectangular" />
                                    <Spinner label="Đang tải dữ liệu demo" />
                                </div>
                                <Progress
                                    label="Tiến độ làm bài"
                                    value={7}
                                    max={10}
                                    showValue
                                />
                            </div>
                        </div>
                        <Toolbar
                            label="Thao tác nội dung mẫu"
                            className="rounded-default border border-outline-variant bg-surface-container-low p-gutter-sm"
                        >
                            <Button variant="outline">Chèn đoạn</Button>
                            <Button variant="outline">Thêm ghi chú</Button>
                        </Toolbar>
                    </section>
                </div>

                <section className="grid gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                    <header className="grid gap-gutter-xs">
                        <h2 className="font-sans text-headline-md">
                            Trường biểu mẫu React Hook Form
                        </h2>
                        <p className="text-body-sm text-on-surface-variant">
                            Các field bên dưới liên kết trực tiếp với một form; thử lưu
                            khi để trống trường bắt buộc.
                        </p>
                    </header>
                    <FormProvider {...form}>
                        <form
                            noValidate
                            onSubmit={form.handleSubmit(() =>
                                setFormStatus("Đã lưu dữ liệu demo."),
                            )}
                            className="grid gap-gutter-lg"
                        >
                            <TextField name="title" label="Tên template" required />
                            <TextareaField
                                name="description"
                                label="Mô tả"
                                maxLength={240}
                            />
                            <NumberField
                                name="points"
                                label="Điểm mặc định"
                                min={0}
                                max={10}
                            />
                            <SelectField name="level" label="Cấp độ" required>
                                <option value="">Chọn cấp độ</option>
                                <option value="beginner">Cơ bản</option>
                                <option value="intermediate">Trung cấp</option>
                                <option value="advanced">Nâng cao</option>
                            </SelectField>
                            <CheckboxGroupField
                                name="skills"
                                label="Kỹ năng"
                                description="Có thể chọn nhiều kỹ năng."
                                options={[
                                    { value: "vocabulary", label: "Từ vựng" },
                                    { value: "grammar", label: "Ngữ pháp" },
                                ]}
                            />
                            <RadioGroupField
                                name="questionType"
                                label="Dạng câu hỏi"
                                variant="card"
                                options={[
                                    { value: "single", label: "Một đáp án" },
                                    { value: "multiple", label: "Nhiều đáp án" },
                                ]}
                            />
                            <SwitchField
                                name="showHints"
                                label="Cho phép xem gợi ý"
                                description="Bật hoặc tắt gợi ý cho người học."
                            />
                            <RichTextField
                                name="knowledge"
                                label="Kiến thức bài học"
                                description="Dùng thanh công cụ để định dạng nội dung bài học."
                                maxLength={3000}
                            />
                            <div className="grid gap-gutter-sm">
                                <p className="text-label-lg text-on-surface">
                                    Các đáp án
                                </p>
                                {answerArray.fields.map((answer, index) => (
                                    <FieldArrayRow
                                        key={answer.id}
                                        name={`answers.${index}.text`}
                                        correctName={`answers.${index}.correct`}
                                        label={`Đáp án ${index + 1}`}
                                        index={index}
                                        isFirst={index === 0}
                                        isLast={index === answerArray.fields.length - 1}
                                        onRemove={() => answerArray.remove(index)}
                                        onMove={answerArray.move}
                                    />
                                ))}
                                <button
                                    type="button"
                                    onClick={() =>
                                        answerArray.append({ text: "", correct: false })
                                    }
                                    className="inline-flex min-h-12 items-center justify-center justify-self-start rounded-default border border-outline-variant px-gutter-md text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    Thêm đáp án
                                </button>
                            </div>
                            <div className="grid gap-gutter-xs">
                                <p className="text-label-lg text-on-surface">
                                    Trạng thái lưu
                                </p>
                                <p
                                    aria-live="polite"
                                    className="text-body-sm text-on-surface-variant"
                                >
                                    {form.formState.isSubmitting
                                        ? "Đang lưu…"
                                        : formStatus}
                                </p>
                                <p className="text-body-sm text-on-surface-variant">
                                    Thông báo mẫu của form demo.
                                </p>
                            </div>
                            <FormActions
                                onCancel={() => {
                                    form.reset();
                                    setFormStatus("Đã làm mới form.");
                                }}
                                isSubmitting={form.formState.isSubmitting}
                                position="static"
                            />
                        </form>
                    </FormProvider>
                </section>

                <section
                    id="demo-actions"
                    className="grid gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg"
                >
                    <h2 className="font-sans text-headline-md">
                        Hành động và điều hướng
                    </h2>
                    <div className="grid gap-gutter-lg lg:grid-cols-2">
                        <div className="grid content-start gap-gutter-md">
                            <h3 className="text-title-lg">Nút thao tác</h3>
                            <div className="flex flex-wrap gap-gutter-sm">
                                <Button>Lưu template</Button>
                                <Button variant="danger">Xóa template</Button>
                                <Button variant="transparent">Nền trong suốt</Button>
                                <Button loading>Đang lưu</Button>
                            </div>
                            <div className="flex items-center justify-between rounded-default border border-outline-variant p-gutter-sm">
                                <span className="text-body-sm text-on-surface-variant">
                                    {actionNotice}
                                </span>
                                <DropdownMenu
                                    items={[
                                        {
                                            label: "Sửa bài học",
                                            onSelect: () =>
                                                setActionNotice("Đã chọn sửa bài học."),
                                        },
                                        {
                                            label: "Nhân bản",
                                            onSelect: () =>
                                                setActionNotice(
                                                    "Đã chọn nhân bản bài học.",
                                                ),
                                        },
                                        {
                                            label: "Xóa bài học",
                                            destructive: true,
                                            onSelect: () =>
                                                setActionNotice("Đã chọn xóa bài học."),
                                        },
                                    ]}
                                />
                            </div>
                            <Breadcrumb
                                items={[
                                    { label: "Thư viện", href: "#demo-actions" },
                                    { label: "Từ vựng", href: "#demo-tabs" },
                                    { label: "Du lịch" },
                                ]}
                            />
                        </div>

                        <div id="demo-tabs" className="grid content-start gap-gutter-md">
                            <h3 className="text-title-lg">Tabs</h3>
                            <Tabs
                                label="Nội dung bài học mẫu"
                                defaultValue="knowledge"
                                items={[
                                    {
                                        value: "knowledge",
                                        label: "Kiến thức",
                                        content: (
                                            <p className="text-body-md">
                                                Nội dung kiến thức của template.
                                            </p>
                                        ),
                                    },
                                    {
                                        value: "exercises",
                                        label: "Bài tập",
                                        content: (
                                            <p className="text-body-md">
                                                Danh sách bài tập của template.
                                            </p>
                                        ),
                                    },
                                    {
                                        value: "settings",
                                        label: "Cài đặt",
                                        content: (
                                            <p className="text-body-md">
                                                Thiết lập template.
                                            </p>
                                        ),
                                    },
                                ]}
                            />
                        </div>
                    </div>

                    <div className="grid gap-gutter-lg lg:grid-cols-2">
                        <div
                            id="demo-pagination"
                            className="grid content-start gap-gutter-md"
                        >
                            <h3 className="text-title-lg">Phân trang</h3>
                            <Pagination
                                page={demoPage}
                                pageCount={12}
                                onPageChange={setDemoPage}
                            />
                            <p
                                aria-live="polite"
                                className="text-body-sm text-on-surface-variant"
                            >
                                Trang hiện tại: {demoPage}
                            </p>
                        </div>
                        <div className="grid content-start gap-gutter-md">
                            <h3 className="text-title-lg">Điều hướng bên</h3>
                            <SidebarNav
                                label="Điều hướng demo"
                                activeHref="#demo-actions"
                                items={[
                                    { label: "Hành động", href: "#demo-actions" },
                                    { label: "Tabs", href: "#demo-tabs" },
                                    { label: "Phân trang", href: "#demo-pagination" },
                                ]}
                            />
                        </div>
                    </div>
                </section>

                <section className="grid gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container-lowest p-gutter-lg">
                    <header className="grid gap-gutter-xs">
                        <h2 className="font-sans text-headline-md">Bề mặt và lớp phủ</h2>
                        <p className="text-body-sm text-on-surface-variant">
                            Ví dụ thẻ nội dung, ngăn xếp lớp phủ và các vùng có thể thu
                            gọn.
                        </p>
                    </header>
                    <div className="grid gap-gutter-md md:grid-cols-3">
                        <Card>
                            <h3 className="text-title-lg">Thẻ nội dung</h3>
                            <p className="mt-gutter-sm text-body-sm text-on-surface-variant">
                                Bề mặt dùng để nhóm thông tin liên quan.
                            </p>
                        </Card>
                        <Card variant="interactive">
                            <h3 className="text-title-lg">Thẻ tương tác</h3>
                            <p className="mt-gutter-sm text-body-sm text-on-surface-variant">
                                Có phản hồi hover và focus-within.
                            </p>
                        </Card>
                        <Card variant="outlined">
                            <h3 className="text-title-lg">Thẻ viền</h3>
                            <p className="mt-gutter-sm text-body-sm text-on-surface-variant">
                                Nền trong suốt với đường viền nhấn mạnh.
                            </p>
                        </Card>
                    </div>
                    <Divider />
                    <div className="flex flex-wrap items-center gap-gutter-md">
                        <Button
                            variant="outline"
                            onClick={() => setShowSurfaceModal(true)}
                        >
                            Mở modal
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setShowDeleteConfirmation(true)}
                        >
                            Thử xác nhận xóa
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => setShowSurfaceDrawer(true)}
                        >
                            Mở drawer
                        </Button>
                        <Popover label="Tùy chọn bài học" trigger="Tùy chọn">
                            <p className="text-body-sm">
                                Thao tác nhanh cho bài học hiện tại.
                            </p>
                        </Popover>
                        <Tooltip label="Lưu thay đổi">
                            <Button variant="outline">Lưu</Button>
                        </Tooltip>
                    </div>
                    <p
                        aria-live="polite"
                        className="text-body-sm text-on-surface-variant"
                    >
                        {actionNotice}
                    </p>
                    <Accordion
                        label="Thông tin bài học mẫu"
                        items={[
                            {
                                value: "knowledge",
                                title: "Kiến thức",
                                content: (
                                    <p>
                                        Nội dung kiến thức có thể thu gọn trên màn hình
                                        nhỏ.
                                    </p>
                                ),
                            },
                            {
                                value: "exercise",
                                title: "Bài tập",
                                content: (
                                    <p>Phần bài tập được hiển thị trong một mục riêng.</p>
                                ),
                            },
                        ]}
                    />
                    <Modal
                        open={showSurfaceModal}
                        onClose={() => setShowSurfaceModal(false)}
                        title="Thông tin bài học"
                        description="Đây là ví dụ về một cửa sổ modal."
                    >
                        <p>Modal phù hợp với tác vụ ngắn cần người dùng tập trung.</p>
                    </Modal>
                    <Modal
                        open={showDeleteConfirmation}
                        onClose={() => setShowDeleteConfirmation(false)}
                        title="Xóa bài học?"
                        description="Bạn có chắc muốn xóa “Từ vựng du lịch”? Thao tác này không thể hoàn tác."
                        confirm={{
                            label: "Xóa bài học",
                            destructive: true,
                            onConfirm: () =>
                                setActionNotice("Đã xác nhận xóa bài học demo."),
                        }}
                    >
                        <p>Nội dung bài học sẽ bị xóa khỏi thư viện.</p>
                    </Modal>
                    <Drawer
                        open={showSurfaceDrawer}
                        onClose={() => setShowSurfaceDrawer(false)}
                        title="Chi tiết bài học"
                        description="Ví dụ về ngăn trượt từ cạnh phải."
                        footer={
                            <Button onClick={() => setShowSurfaceDrawer(false)}>
                                Đóng
                            </Button>
                        }
                    >
                        <p>Xem hoặc chỉnh sửa nhanh thông tin bài học tại đây.</p>
                    </Drawer>
                </section>
            </div>
        </div>
    );
}
