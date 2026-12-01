import {useState} from "react";
import {LessonForm} from "../components/LessonForm";
import {LessonList} from "../components/LessonList";
import {PairForm} from "../components/PairForm";
import {PairList} from "../components/PairList";
import {selectLessonById, useLessonStore} from "../../lessons";

/**
 * Trang quản lý bài học: tạo, đổi tên, xoá bài học và quản lý cặp câu.
 * Dữ liệu được lấy từ lesson store để đồng bộ với các trang khác.
 */
export function CreatePage() {
	const lessons = useLessonStore((state) => state.lessons);
	const addLesson = useLessonStore((state) => state.addLesson);
	const updateLessonTitle = useLessonStore((state) => state.updateLessonTitle);
	const deleteLesson = useLessonStore((state) => state.deleteLesson);
	const addPair = useLessonStore((state) => state.addPair);
	const updatePair = useLessonStore((state) => state.updatePair);
	const deletePair = useLessonStore((state) => state.deletePair);
	const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
	const selectedLesson = selectLessonById(lessons, selectedLessonId);

	function handleAddLesson(title: string) {
		const lessonId = addLesson(title);
		if (lessonId) {
			setSelectedLessonId(lessonId);
		}
		return lessonId;
	}

	function handleDeleteLesson(lessonId: string) {
		deleteLesson(lessonId);
		if (selectedLessonId === lessonId) {
			setSelectedLessonId(null);
		}
	}

	return (
		<section className='create-page' aria-labelledby='create-page-title'>
			<h1 id='create-page-title'>Tạo câu hỏi</h1>
			<p className='page-description'>
				Tạo bài học gồm các cặp câu tiếng Việt và tiếng Anh.
			</p>

			<div className='create-layout'>
				<section
					className='lesson-section'
					aria-labelledby='lesson-section-title'
				>
					<h2 id='lesson-section-title'>Bài học</h2>
					<LessonForm lessons={lessons} onAdd={handleAddLesson} />
					<LessonList
						lessons={lessons}
						selectedLessonId={selectedLessonId}
						onSelect={setSelectedLessonId}
						onRename={updateLessonTitle}
						onDelete={handleDeleteLesson}
					/>
				</section>

				<section className='lesson-detail' aria-labelledby='detail-section-title'>
					<h2 id='detail-section-title'>Nội dung bài học</h2>
					{selectedLesson ? (
						<>
							<h3>{selectedLesson.title}</h3>
							<PairForm
								onAdd={(vietnamese, english) =>
									addPair(selectedLesson.id, {vietnamese, english})
								}
							/>
							<PairList
								pairs={selectedLesson.pairs}
								onUpdate={(pairId, pair) =>
									updatePair(selectedLesson.id, pairId, pair)
								}
								onDelete={(pairId) =>
									deletePair(selectedLesson.id, pairId)
								}
							/>
						</>
					) : (
						<p className='empty-state'>
							Hãy tạo hoặc chọn một bài học để bắt đầu.
						</p>
					)}
				</section>
			</div>
		</section>
	);
}
