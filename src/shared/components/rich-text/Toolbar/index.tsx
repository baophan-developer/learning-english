import { useState } from "react";
import type { Editor } from "@tiptap/core";
import {
    FiAlignCenter,
    FiAlignJustify,
    FiAlignLeft,
    FiAlignRight,
    FiArrowDown,
    FiArrowLeft,
    FiArrowRight,
    FiArrowUp,
    FiBold,
    FiCode,
    FiGrid,
    FiImage,
    FiItalic,
    FiLink,
    FiMessageSquare,
    FiMinus,
    FiRotateCcw,
    FiRotateCw,
    FiTerminal,
    FiTrash2,
    FiUnderline,
} from "react-icons/fi";
import {
    MdFormatClear,
    MdFormatColorFill,
    MdFormatListBulleted,
    MdFormatListNumbered,
    MdFormatStrikethrough,
} from "react-icons/md";
import type { IconType } from "react-icons";
import {
    Button,
    Divider,
    Select,
    Toolbar as SharedToolbar,
} from "@/shared/components/ui";
import { ImageDialog } from "../ImageDialog";
import { LinkDialog } from "../LinkDialog";

interface ToolbarProps {
    editor: Editor;
    disabled?: boolean;
    variant?: "full" | "basic";
}

interface ToolbarButtonProps {
    label: string;
    icon: IconType;
    shortcut?: string;
    active?: boolean;
    disabled?: boolean;
    onClick: () => void;
}

function ToolbarButton({
    active,
    disabled = false,
    icon: Icon,
    label,
    onClick,
    shortcut,
}: ToolbarButtonProps) {
    return (
        <Button
            variant={active ? "secondary" : "transparent"}
            type="button"
            aria-label={label}
            aria-pressed={active}
            title={shortcut ? `${label} (${shortcut})` : label}
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClick}
            className="min-w-10 shrink-0 px-gutter-sm"
        >
            <Icon aria-hidden="true" className="size-5" />
        </Button>
    );
}

export function Toolbar({ disabled = false, editor, variant = "full" }: ToolbarProps) {
    const [linkDialogOpen, setLinkDialogOpen] = useState(false);
    const [imageDialogOpen, setImageDialogOpen] = useState(false);
    const inTable = editor.isActive("table");

    if (variant === "basic") {
        return (
            <SharedToolbar
                label="Định dạng bài học"
                className="flex flex-wrap items-center gap-gutter-xs border-b border-outline-variant bg-surface-container-low p-gutter-sm"
            >
                <div
                    role="group"
                    aria-label="Định dạng cơ bản"
                    className="flex flex-wrap items-center gap-gutter-xs"
                >
                    <ToolbarButton
                        label="Đậm"
                        icon={FiBold}
                        shortcut="Ctrl/Cmd+B"
                        active={editor.isActive("bold")}
                        disabled={disabled || !editor.can().toggleBold()}
                        onClick={() => editor.chain().focus().toggleBold().run()}
                    />
                    <ToolbarButton
                        label="Nghiêng"
                        icon={FiItalic}
                        shortcut="Ctrl/Cmd+I"
                        active={editor.isActive("italic")}
                        disabled={disabled || !editor.can().toggleItalic()}
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                    />
                    <ToolbarButton
                        label="Gạch chân"
                        icon={FiUnderline}
                        shortcut="Ctrl/Cmd+U"
                        active={editor.isActive("underline")}
                        disabled={disabled || !editor.can().toggleUnderline()}
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                    />
                    <ToolbarButton
                        label="Danh sách chấm"
                        icon={MdFormatListBulleted}
                        active={editor.isActive("bulletList")}
                        disabled={disabled || !editor.can().toggleBulletList()}
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                    />
                    <ToolbarButton
                        label="Danh sách số"
                        icon={MdFormatListNumbered}
                        active={editor.isActive("orderedList")}
                        disabled={disabled || !editor.can().toggleOrderedList()}
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    />
                    <ToolbarButton
                        label="Trích dẫn"
                        icon={FiMessageSquare}
                        active={editor.isActive("blockquote")}
                        disabled={disabled || !editor.can().toggleBlockquote()}
                        onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    />
                </div>
                <div className="ml-auto">
                    <ToolbarButton
                        label="Hoàn tác"
                        icon={FiRotateCcw}
                        shortcut="Ctrl/Cmd+Z"
                        disabled={disabled || !editor.can().undo()}
                        onClick={() => editor.chain().focus().undo().run()}
                    />
                </div>
            </SharedToolbar>
        );
    }

    return (
        <>
            <SharedToolbar
                label="Định dạng bài học"
                className="border-b border-outline-variant bg-surface-container-low p-gutter-sm"
            >
                <div
                    role="group"
                    aria-label="Định dạng chữ"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    <ToolbarButton
                        label="Đậm"
                        icon={FiBold}
                        shortcut="Ctrl/Cmd+B"
                        active={editor.isActive("bold")}
                        disabled={disabled || !editor.can().toggleBold()}
                        onClick={() => editor.chain().focus().toggleBold().run()}
                    />
                    <ToolbarButton
                        label="Nghiêng"
                        icon={FiItalic}
                        shortcut="Ctrl/Cmd+I"
                        active={editor.isActive("italic")}
                        disabled={disabled || !editor.can().toggleItalic()}
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                    />
                    <ToolbarButton
                        label="Gạch chân"
                        icon={FiUnderline}
                        shortcut="Ctrl/Cmd+U"
                        active={editor.isActive("underline")}
                        disabled={disabled || !editor.can().toggleUnderline()}
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                    />
                    <ToolbarButton
                        label="Gạch ngang"
                        icon={MdFormatStrikethrough}
                        active={editor.isActive("strike")}
                        disabled={disabled || !editor.can().toggleStrike()}
                        onClick={() => editor.chain().focus().toggleStrike().run()}
                    />
                    <ToolbarButton
                        label="Mã nội dòng"
                        icon={FiCode}
                        active={editor.isActive("code")}
                        disabled={disabled || !editor.can().toggleCode()}
                        onClick={() => editor.chain().focus().toggleCode().run()}
                    />
                </div>

                <Divider orientation="vertical" className="h-8" />

                <div
                    role="group"
                    aria-label="Kiểu đoạn"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    <Select
                        label="Kiểu đoạn"
                        labelHidden
                        disabled={disabled}
                        value={
                            editor.isActive("heading", { level: 1 })
                                ? "h1"
                                : editor.isActive("heading", { level: 2 })
                                  ? "h2"
                                  : editor.isActive("heading", { level: 3 })
                                    ? "h3"
                                    : "paragraph"
                        }
                        onChange={(event) => {
                            const value = event.currentTarget.value;
                            const chain = editor.chain().focus();
                            if (value === "paragraph") chain.setParagraph().run();
                            else
                                chain
                                    .toggleHeading({
                                        level: Number(value.slice(1)) as 1 | 2 | 3,
                                    })
                                    .run();
                        }}
                        className="min-h-10 max-w-36 min-w-0 px-gutter-sm py-0 text-label-md"
                    >
                        <option value="paragraph">Đoạn văn</option>
                        <option value="h1">Tiêu đề 1</option>
                        <option value="h2">Tiêu đề 2</option>
                        <option value="h3">Tiêu đề 3</option>
                    </Select>
                    <ToolbarButton
                        label="Danh sách chấm"
                        icon={MdFormatListBulleted}
                        active={editor.isActive("bulletList")}
                        disabled={disabled || !editor.can().toggleBulletList()}
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                    />
                    <ToolbarButton
                        label="Danh sách số"
                        icon={MdFormatListNumbered}
                        active={editor.isActive("orderedList")}
                        disabled={disabled || !editor.can().toggleOrderedList()}
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    />
                    <ToolbarButton
                        label="Trích dẫn"
                        icon={FiMessageSquare}
                        active={editor.isActive("blockquote")}
                        disabled={disabled || !editor.can().toggleBlockquote()}
                        onClick={() => editor.chain().focus().toggleBlockquote().run()}
                    />
                    <ToolbarButton
                        label="Khối mã"
                        icon={FiTerminal}
                        active={editor.isActive("codeBlock")}
                        disabled={disabled || !editor.can().toggleCodeBlock()}
                        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                    />
                    <ToolbarButton
                        label="Đường kẻ ngang"
                        icon={FiMinus}
                        disabled={disabled}
                        onClick={() => editor.chain().focus().setHorizontalRule().run()}
                    />
                </div>

                <Divider orientation="vertical" className="h-8" />

                <div
                    role="group"
                    aria-label="Căn lề"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    {(
                        [
                            ["left", "Căn trái", FiAlignLeft],
                            ["center", "Căn giữa", FiAlignCenter],
                            ["right", "Căn phải", FiAlignRight],
                            ["justify", "Căn đều", FiAlignJustify],
                        ] as const
                    ).map(([alignment, label, icon]) => (
                        <ToolbarButton
                            key={alignment}
                            label={label}
                            icon={icon}
                            active={editor.isActive({ textAlign: alignment })}
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().setTextAlign(alignment).run()
                            }
                        />
                    ))}
                </div>

                <Divider orientation="vertical" className="h-8" />

                <div
                    role="group"
                    aria-label="Màu chữ và tô nền"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    <Select
                        label="Màu chữ"
                        labelHidden
                        defaultValue=""
                        disabled={disabled}
                        onChange={(event) => {
                            if (event.currentTarget.value) {
                                editor
                                    .chain()
                                    .focus()
                                    .setColor(event.currentTarget.value)
                                    .run();
                                event.currentTarget.value = "";
                            }
                        }}
                        className="min-h-10 max-w-32 min-w-0 px-gutter-sm py-0 text-label-md"
                    >
                        <option value="" disabled>
                            Màu chữ
                        </option>
                        <option value="rgb(var(--primary))">Màu chính</option>
                        <option value="rgb(var(--secondary))">Màu phụ</option>
                        <option value="rgb(var(--error))">Màu lỗi</option>
                    </Select>
                    <ToolbarButton
                        label="Tô nền"
                        icon={MdFormatColorFill}
                        active={editor.isActive("highlight")}
                        disabled={disabled || !editor.can().toggleHighlight()}
                        onClick={() =>
                            editor
                                .chain()
                                .focus()
                                .toggleHighlight({
                                    color: "rgb(var(--secondary-container))",
                                })
                                .run()
                        }
                    />
                </div>

                <Divider orientation="vertical" className="h-8" />

                <div
                    role="group"
                    aria-label="Chèn nội dung"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    <ToolbarButton
                        label="Chèn hoặc sửa liên kết"
                        icon={FiLink}
                        active={editor.isActive("link")}
                        disabled={disabled}
                        onClick={() => setLinkDialogOpen(true)}
                    />
                    <ToolbarButton
                        label="Chèn ảnh"
                        icon={FiImage}
                        disabled={disabled}
                        onClick={() => setImageDialogOpen(true)}
                    />
                    <ToolbarButton
                        label="Chèn bảng"
                        icon={FiGrid}
                        disabled={disabled}
                        onClick={() =>
                            editor
                                .chain()
                                .focus()
                                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                                .run()
                        }
                    />
                </div>

                <Divider orientation="vertical" className="h-8" />

                <div
                    role="group"
                    aria-label="Thao tác bảng"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    <ToolbarButton
                        label="Thêm hàng"
                        icon={FiArrowDown}
                        disabled={disabled || !inTable || !editor.can().addRowAfter()}
                        onClick={() => editor.chain().focus().addRowAfter().run()}
                    />
                    <ToolbarButton
                        label="Xóa hàng"
                        icon={FiArrowUp}
                        disabled={disabled || !inTable || !editor.can().deleteRow()}
                        onClick={() => editor.chain().focus().deleteRow().run()}
                    />
                    <ToolbarButton
                        label="Thêm cột"
                        icon={FiArrowRight}
                        disabled={disabled || !inTable || !editor.can().addColumnAfter()}
                        onClick={() => editor.chain().focus().addColumnAfter().run()}
                    />
                    <ToolbarButton
                        label="Xóa cột"
                        icon={FiArrowLeft}
                        disabled={disabled || !inTable || !editor.can().deleteColumn()}
                        onClick={() => editor.chain().focus().deleteColumn().run()}
                    />
                    <ToolbarButton
                        label="Xóa bảng"
                        icon={FiTrash2}
                        disabled={disabled || !inTable || !editor.can().deleteTable()}
                        onClick={() => editor.chain().focus().deleteTable().run()}
                    />
                </div>

                <Divider orientation="vertical" className="h-8" />

                <div
                    role="group"
                    aria-label="Lịch sử và định dạng"
                    className="flex min-w-0 flex-wrap items-center gap-gutter-xs"
                >
                    <ToolbarButton
                        label="Hoàn tác"
                        icon={FiRotateCcw}
                        shortcut="Ctrl/Cmd+Z"
                        disabled={disabled || !editor.can().undo()}
                        onClick={() => editor.chain().focus().undo().run()}
                    />
                    <ToolbarButton
                        label="Làm lại"
                        icon={FiRotateCw}
                        shortcut="Ctrl/Cmd+Shift+Z"
                        disabled={disabled || !editor.can().redo()}
                        onClick={() => editor.chain().focus().redo().run()}
                    />
                    <ToolbarButton
                        label="Xóa định dạng"
                        icon={MdFormatClear}
                        disabled={disabled}
                        onClick={() =>
                            editor.chain().focus().clearNodes().unsetAllMarks().run()
                        }
                    />
                </div>
            </SharedToolbar>
            {linkDialogOpen && (
                <LinkDialog
                    editor={editor}
                    open
                    onClose={() => setLinkDialogOpen(false)}
                />
            )}
            {imageDialogOpen && (
                <ImageDialog
                    editor={editor}
                    open
                    onClose={() => setImageDialogOpen(false)}
                />
            )}
        </>
    );
}
