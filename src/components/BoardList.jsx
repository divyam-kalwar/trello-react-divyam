import { Card, Flex, Input, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import BoardItem from './BoardItem';
import AddCardForm from './AddCardForm';

const BoardList = ({
    list,
    cards,
    editingListId,
    listNameDraft,
    cancelListBlurRef,
    editingCardId,
    cardNameDraft,
    cancelCardBlurRef,
    activeListId,
    cardName,
    saving,
    addCardRef,
    onListDraftChange,
    onSaveListName,
    onStartEditingList,
    onCancelEditingList,
    onCardDraftChange,
    onSaveCardName,
    onStartEditingCard,
    onCancelEditingCard,
    onCardNameChange,
    onAddCard,
    onStartAddingCard,
    onCancelAddingCard,
    onDeleteCard,
    deletingCardId,
    onOpenCard
}) => (
    <Card
        variant="borderless"
        style={{
            flex: '0 0 280px',
            background: '#f1f2f4',
            borderRadius: 10,
            maxHeight: 'calc(100vh - 110px)',
            overflowY: 'auto'
        }}
        styles={{ body: { padding: '14px 16px 10px' } }}
    >
        <Flex align="center" justify="space-between" style={{ marginBottom: 10 }}>
            {editingListId === list.id ? (
                <Input
                    autoFocus
                    size="small"
                    value={listNameDraft}
                    onChange={(event) => onListDraftChange(event.target.value)}
                    onPressEnter={(event) => event.currentTarget.blur()}
                    onBlur={() => {
                        if (cancelListBlurRef.current) {
                            cancelListBlurRef.current = false;
                            return;
                        }
                        onSaveListName(list.id);
                    }}
                    onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                            cancelListBlurRef.current = true;
                            onCancelEditingList();
                            event.currentTarget.blur();
                        }
                    }}
                    onClick={(event) => event.stopPropagation()}
                    style={{ fontWeight: 600 }}
                />
            ) : (
                <Typography.Title
                    level={5}
                    onClick={() => onStartEditingList(list)}
                    style={{ margin: 0, fontSize: 16, cursor: 'pointer' }}
                >
                    {list.name}
                </Typography.Title>
            )}
            <span>{cards.length}</span>
        </Flex>

        {cards.map(card => (
            <BoardItem
                key={card.id}
                card={card}
                isEditing={editingCardId === card.id}
                draft={cardNameDraft}
                cancelBlurRef={cancelCardBlurRef}
                onDraftChange={onCardDraftChange}
                onStartEditing={onStartEditingCard}
                onSave={onSaveCardName}
                onCancelEditing={onCancelEditingCard}
                onDelete={onDeleteCard}
                isDeleting={deletingCardId === card.id}
                onOpen={() => onOpenCard(card, list)}
            />
        ))}

        {activeListId === list.id ? (
            <AddCardForm
                containerRef={addCardRef}
                name={cardName}
                saving={saving}
                onNameChange={onCardNameChange}
                onAdd={onAddCard}
                onCancel={onCancelAddingCard}
            />
        ) : (
            <Flex
                align="center"
                gap={8}
                style={{ color: '#44546f', cursor: 'pointer' }}
                onClick={() => onStartAddingCard(list.id)}
            >
                <PlusOutlined />
                Add a card
            </Flex>
        )}
    </Card>
);

export default BoardList;
