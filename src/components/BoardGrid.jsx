import { Row } from 'antd';
import BoardCard from './BoardCard';

const BoardGrid = ({
    boards,
    onBoardClick,
    onBoardDelete,
    deletingBoardId
}) => (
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
