import { Button, Card as AntCard, Flex, Input, Popconfirm, Typography } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import BoardItem from './BoardItem';
import AddCardForm from './AddCardForm';
import type { MutableRefObject, RefObject } from 'react';
import type { Card } from '../types/card';
import type { List } from '../types/list';

interface BoardListProps {
  list: List;
  cards: Card[];
  editingListId: string | null;
  listNameDraft: string;
  cancelListBlurRef: MutableRefObject<boolean>;
  editingCardId: string | null;
  cardNameDraft: string;
  cancelCardBlurRef: MutableRefObject<boolean>;
  activeListId: string | null;
  cardName: string;
  saving: boolean;
  addCardRef: RefObject<HTMLDivElement | null>;
  onListDraftChange: (name: string) => void;
  onSaveListName: (listId: string) => void;
  onStartEditingList: (list: List) => void;
  onCancelEditingList: () => void;
  onCardDraftChange: (name: string) => void;
  onSaveCardName: (cardId: string) => void;
  onStartEditingCard: (card: Card) => void;
  onCancelEditingCard: () => void;
  onCardNameChange: (name: string) => void;
  onAddCard: () => void;
  onStartAddingCard: (listId: string) => void;
  onCancelAddingCard: () => void;
  onDeleteCard: (cardId: string) => void;
  deletingCardId: string | null;
  onOpenCard: (card: Card, list: List) => void;
  onDeleteList: (listId: string) => void;
  deletingList: boolean;
}

const listDeleteButtonStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 24,
  minWidth: 24,
  height: 24,
  padding: 0,
  lineHeight: 1,
  transform: 'translateX(-7px)',
};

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
  onOpenCard,
  onDeleteList,
  deletingList,
}: BoardListProps) => (
  <AntCard
    variant="borderless"
    style={{
      flex: '0 0 280px',
      background: '#f1f2f4',
      borderRadius: 10,
      maxHeight: 'calc(100vh - 110px)',
      overflowY: 'auto',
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
      <Flex align="center" gap={8}>
        <span>{cards.length}</span>
        <Popconfirm
          title="Delete this list?"
          description="Trello will archive it and remove it from this board."
          okText="Delete"
          cancelText="Cancel"
          okButtonProps={{ danger: true, loading: deletingList }}
          onConfirm={() => onDeleteList(list.id)}
        >
          <Button
            type="text"
            size="small"
            aria-label={`Delete ${list.name}`}
            title="Delete list"
            icon={
              <DeleteOutlined style={{ display: 'block' }} />
            }
            disabled={deletingList}
            style={listDeleteButtonStyle}
            onClick={event => event.stopPropagation()}
          />
        </Popconfirm>
      </Flex>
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
  </AntCard>
);

export default BoardList;
