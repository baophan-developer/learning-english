import {useState} from "react";
import type {SentencePair} from "../../lessons";
import {InlinePairEdit} from "./InlinePairEdit";
import {Button} from "../../../components/ui/button";

interface PairListProps {
	pairs: SentencePair[];
	onUpdate: (pairId: string, pair: Omit<SentencePair, "id">) => void;
	onDelete: (pairId: string) => void;
}

/**
 * Danh sách cặp câu hỗ trợ sửa inline, xoá và trạng thái rỗng.
 * Dữ liệu và callback đều được truyền từ CreatePage.
 */
export function PairList({pairs, onUpdate, onDelete}: PairListProps) {
	const [editingId, setEditingId] = useState<string | null>(null);

	function startEditing(pair: SentencePair) {
		setEditingId(pair.id);
	}

	if (pairs.length === 0) {
		return <p className='empty-state'>Bài học chưa có câu nào</p>;
	}

	return (
		<ul className='pair-list'>
			{pairs.map((pair) => (
				<li className='pair-item' key={pair.id}>
					{editingId === pair.id ? (
						<InlinePairEdit
							pair={pair}
							onUpdate={onUpdate}
							onCancel={() => setEditingId(null)}
						/>
					) : (
						<>
							<div className='pair-content'>
								<p>
									<strong>Vi:</strong> {pair.vietnamese}
								</p>
								<p>
									<strong>En:</strong> {pair.english}
								</p>
							</div>
							<div className='item-actions'>
								<Button type='button' onClick={() => startEditing(pair)}>
									Sửa
								</Button>
								<Button
									type='button'
									className='danger-button'
									onClick={() => onDelete(pair.id)}
								>
									Xoá
								</Button>
							</div>
						</>
					)}
				</li>
			))}
		</ul>
	);
}
