import { Row } from 'antd';
import BoardCard from './BoardCard';
import type { Board } from '../types/board';

interface BoardGridProps {
  boards: Board[];
  onBoardClick: (boardId: string) => void;
  onBoardDelete: (boardId: string) => void;
  deletingBoardId: string | null;
}

const BoardGrid = ({
  boards,
  onBoardClick,
  onBoardDelete,
  deletingBoardId,
}: BoardGridProps) => (
  <Row gutter={[16, 16]}>
    {boards.map(board => (
      <BoardCard
        key={board.id}
        board={board}
        onClick={() => onBoardClick(board.id)}
        onDelete={() => onBoardDelete(board.id)}
        deleting={deletingBoardId === board.id}
      />
    ))}
  </Row>
);

export default BoardGrid;
