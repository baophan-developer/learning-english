import {useState} from "react";
import type {Lesson} from "../../lessons";
import {InlineLessonRename} from "./InlineLessonRename";
import {Button} from "../../../components/ui/button";
import {Modal} from "../../../components/ui/modal";

interface LessonListProps {
	lessons: Lesson[];
	selectedLessonId: string | null;
	onSelect: (lessonId: string) => void;
	onRename: (lessonId: string, title: string) => void;
	onDelete: (lessonId: string) => void;
}

/**
 * Danh sách bài học với chọn, đổi tên inline và xác nhận xoá.
 * Nhận callback từ CreatePage để cập nhật lesson store.
 */
export function LessonList({
	lessons,
	selectedLessonId,
	onSelect,
	onRename,
	onDelete,
}: LessonListProps) {
	const [renamingId, setRenamingId] = useState<string | null>(null);
	const [deleteLessonId, setDeleteLessonId] = useState<string | null>(null);
	const lessonPendingDelete = lessons.find((lesson) => lesson.id === deleteLessonId);

	function startRenaming(lesson: Lesson) {
		setRenamingId(lesson.id);
	}

	function confirmDelete() {
		if (!lessonPendingDelete) {
			return;
		}

		onDelete(lessonPendingDelete.id);
		setDeleteLessonId(null);
	}

	if (lessons.length === 0) {
		return (
			<p className='empty-state'>Chưa có bài học nào, hãy tạo bài học đầu tiên</p>
		);
	}

	return (
		<>
			<ul className='lesson-list'>
				{lessons.map((lesson) => (
					<li
						className={`lesson-item${lesson.id === selectedLessonId ? " lesson-item-active" : ""}`}
						key={lesson.id}
					>
						{renamingId === lesson.id ? (
							<InlineLessonRename
								lessonId={lesson.id}
								title={lesson.title}
								onRename={onRename}
								onCancel={() => setRenamingId(null)}
							/>
						) : (
							<button
								type='button'
								className='lesson-select'
								onClick={() => onSelect(lesson.id)}
							>
								<span>{lesson.title}</span>
								<small>{lesson.pairs.length} cặp câu</small>
							</button>
						)}
						{renamingId !== lesson.id ? (
							<div className='item-actions'>
								<Button
									type='button'
									onClick={() => startRenaming(lesson)}
								>
									Đổi tên
								</Button>
								<Button
									type='button'
									variant='error'
									onClick={() => setDeleteLessonId(lesson.id)}
								>
									Xoá
								</Button>
							</div>
						) : null}
					</li>
				))}
			</ul>
			<Modal
				open={Boolean(lessonPendingDelete)}
				onClose={() => setDeleteLessonId(null)}
				size='sm'
			>
				<Modal.Header>Xác nhận xoá bài học</Modal.Header>
				<Modal.Body>
					Bạn có chắc muốn xoá bài học “{lessonPendingDelete?.title}”? Các câu
					trong bài học cũng sẽ bị xoá.
				</Modal.Body>
				<Modal.Footer>
					<Button type='button' onClick={() => setDeleteLessonId(null)}>
						Huỷ
					</Button>
					<Button type='button' variant='error' onClick={confirmDelete}>
						Xoá bài học
					</Button>
				</Modal.Footer>
			</Modal>
		</>
	);
}
