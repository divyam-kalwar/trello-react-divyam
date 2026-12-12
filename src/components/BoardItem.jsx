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
    onCancelEditing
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
        <Flex align="center" justify="space-between">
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
                    style={{ cursor: 'pointer' }}
                >
                    {card.name}
                </span>
            )}
            <DeleteOutlined style={{ cursor: 'pointer', color: '#6b778c' }} />
        </Flex>
    </Card>
);

export default BoardItem;
