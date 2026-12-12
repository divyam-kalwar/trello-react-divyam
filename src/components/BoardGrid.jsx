import { Row } from 'antd';
import BoardCard from './BoardCard';

const BoardGrid = ({ boards, onBoardClick }) => (
    <Row gutter={[16, 16]}>
        {boards.map(board => (
            <BoardCard
                key={board.id}
                board={board}
                onClick={() => onBoardClick(board.id)}
            />
        ))}
    </Row>
);

export default BoardGrid;
