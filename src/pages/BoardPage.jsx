import { Card, Col } from 'antd';

const { Meta } = Card;

const BoardCard = ({ board, onClick }) => {
    return (
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card
                hoverable
                className="board-card"
                cover={
                    <div
                        role="img"
                        aria-label={`${board.name} background`}
                        style={{
                            height: 100,
                            backgroundColor: board.backgroundColor || '#086AA5',
                            backgroundImage: board.backgroundImage
                                ? `url("${board.backgroundImage}")`
                                : undefined,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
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