
import { useEffect, useRef } from 'react';
import { Card, Flex, Input } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';

const BoardItem = ({
    card,
    isEditing,
    draft,
    cancelBlurRef,
    onDraftChange,
    onStartEditing,
    onSave,
    onCancelEditing,
    onDelete,
    isDeleting,
    onOpen
}) => {
    const clickTimerRef = useRef(null);

    useEffect(() => () => clearTimeout(clickTimerRef.current), []);

    const handleClick = () => {
        if (isEditing) return;

        clearTimeout(clickTimerRef.current);
        clickTimerRef.current = setTimeout(onOpen, 500);
    };

    const handleNameDoubleClick = (event) => {
        event.stopPropagation();
        clearTimeout(clickTimerRef.current);
        onStartEditing(card);
    };

    return (
        <Card
            variant="borderless"
            hoverable
            size="small"
            onClick={handleClick}
            style={{
                marginBottom: 8,
                borderRadius: 8,
                cursor: 'pointer'
            }}
            styles={{ body: { padding: 12 } }}
        >
            <Flex align="center" justify="space-between" gap={8}>
                {isEditing ? (
                    <Input
                        autoFocus
                        size="small"
                        value={draft}
                        onFocus={(event) => event.currentTarget.select()}
                        onChange={(event) => onDraftChange(event.target.value)}
                        onPressEnter={(event) => event.currentTarget.blur()}
                        onBlur={() => {
                            if (cancelBlurRef.current) {
                                cancelBlurRef.current = false;
                                return;
                            }

                            onSave(card.id);
                        }}
                        onKeyDown={(event) => {
                            if (event.key === 'Escape') {
                                cancelBlurRef.current = true;
                                onCancelEditing();
                                event.currentTarget.blur();
                            }
                        }}
                        onClick={(event) => event.stopPropagation()}
                    />
                ) : (
                    <span
                        onDoubleClick={handleNameDoubleClick}
                        style={{ flex: 1 }}
                    >
                        {card.name}
                    </span>
                )}

                <DeleteOutlined
                    onClick={(event) => {
                        event.stopPropagation();

                        if (!isDeleting) {
                            onDelete(card.id);
                        }
                    }}
                    style={{
                        cursor: isDeleting ? 'not-allowed' : 'pointer',
                        color: '#6b778c',
                        opacity: isDeleting ? 0.5 : 1
                    }}
                />
            </Flex>
        </Card>
    );
};

export default BoardItem;
