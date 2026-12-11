import { Card, Col } from "antd";

const BoardCard = ({ board, onClick }) => {
    return (
        <Col flex="0 0 300px">
            <Card
                hoverable
                className="board-card"
                style={{
                    background: board.background,
                    height: 100,
                }}
                onClick={onClick}
            >
                <span className="board-card_name">
                    {board.id} {board.name}
                </span>
            </Card>
        </Col>
    );
};

export default BoardCard;