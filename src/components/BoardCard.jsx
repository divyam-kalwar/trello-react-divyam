import { Card, Col } from "antd";

const { Meta } = Card;

const BoardCard = ({ board, onClick }) => {
    return (
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card
                hoverable
                className="board-card"
                cover={
                    <img
                        draggable={false}
                        alt={board.name}
                        src={board.backgroundImage || undefined}
                        style={{
                            height: 100,
                            objectFit: "cover",
                        }}
                    />
                }
                onClick={onClick}
            >
                <Meta title={board.name} />
            </Card>
        </Col>
    );
};

export default BoardCard;