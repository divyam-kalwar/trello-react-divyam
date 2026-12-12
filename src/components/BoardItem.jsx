
import { Card, Flex, Input, Popconfirm } from 'antd';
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
    isDeleting
}) => (
    <Card
        variant="borderless"
        hoverable
        size="small"
        onDoubleClick={(event) => {
            event.stopPropagation();

            if (!isEditing) {
                onStartEditing(card);
            }
        }}
        style={{ marginBottom: 8, borderRadius: 8 }}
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
                    onDoubleClick={(event) => event.stopPropagation()}
                />
            ) : (
                <span
                    onDoubleClick={() => onStartEditing(card)}
                    style={{ cursor: 'pointer', flex: 1 }}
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

export default BoardItem;
