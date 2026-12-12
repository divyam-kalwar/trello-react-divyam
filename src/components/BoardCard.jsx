import { Button, Card, Col, Popconfirm } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

const { Meta } = Card;

const BoardCard = ({ board, onClick, onDelete, deleting }) => {
    return (
        <Col xs={24} sm={12} md={8} lg={6} xl={4}>
            <Card
                hoverable
                className="board-card"
                cover={
                    <div
                        style={{
                            position: "relative",
                            height: 100,
                        }}
                    >
                        <div
                            role="img"
                            aria-label={`${board.name} background`}
                            style={{
                                height: "100%",
                                backgroundColor: board.backgroundColor || "#086AA5",
                                backgroundImage: board.backgroundImage
                                    ? `url("${board.backgroundImage}")`
                                    : undefined,
                                backgroundSize: "cover",
                                backgroundPosition: "center"
                            }}
                        />
                        <div
                            onClick={event => event.stopPropagation()}
                            style={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                zIndex: 1
                            }}
                        >
                            <Popconfirm
                                title="Delete this board?"
                                description="This permanently deletes the board, its lists, and its cards."
                                okText="Delete"
                                cancelText="Cancel"
                                okButtonProps={{ danger: true, loading: deleting }}
                                onConfirm={onDelete}
                            >
                                <Button
                                    type="text"
                                    danger
                                    aria-label={`Delete ${board.name}`}
                                    title="Delete board"
                                    icon={<DeleteOutlined />}
                                    disabled={deleting}
                                    onClick={event => event.stopPropagation()}
                                    style={{
                                        background: "rgba(255, 255, 255, 0.92)"
                                    }}
                                />
                            </Popconfirm>
                        </div>
                    </div>
                }
                onClick={event => {
                    if (!event.currentTarget.contains(event.target)) return;
                    onClick();
                }}
            >
                <Meta title={board.name} />
            </Card>
        </Col>
    );
};

export default BoardCard;