import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Flex, Layout, Input, message } from 'antd';
import { Helmet } from 'react-helmet-async';

import {
  getLists,
  getCards,
  getBoardById,
  createCard,
  createList,
  updateListName,
  archiveList,
  updateCardName,
  updateBoardName,
  getCardChecklists,
  createChecklist,
  createChecklistItem,
  updateCardCheckItem,
  deleteChecklist,
  deleteCard,
} from '../services';

import AppHeader from '../components/AppHeader';
import BoardList from '../components/BoardList';
import AddListForm from '../components/AddListForm';
import CardDetailsModal from '../components/CardDetailsModal';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../app/store';
import type { Board } from '../types/board';
import type { Card } from '../types/card';
import type { List } from '../types/list';
import type { CheckList, ChecklistResponse } from '../types/checklist';
import type { CheckItem } from '../types/checkItem';
import { setBoard, clearBoard } from '../features/boardSlice';
import { updateBoard as updateBoardInStore } from '../features/boardsSlice';
import { setCards, addCard, updateCard, removeCard, clearCardsForList, clearCards } from '../features/cardsSlice';
import { setLists, addList, updateList, removeList, clearLists } from '../features/listsSlice';
import { setChecklists, addChecklist, removeChecklist, clearChecklists, clearChecklistsForCard } from '../features/checklistsSlice';
import { setItems, addItem, updateItem, clearItems, clearItemsForChecklist } from '../features/checkItemsSlice';

const { Content } = Layout;

const BoardPage = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Refs
  const addCardRef = useRef<HTMLDivElement>(null);
  const addListRef = useRef<HTMLDivElement>(null);

  const cancelListBlurRef = useRef(false);
  const cancelCardBlurRef = useRef(false);
  const cancelBoardBlurRef = useRef(false);

  const board = useSelector((state: RootState) => state.boardSlice.board);
  const lists = useSelector((state: RootState) => state.listsSlice.lists);
  const cardsByList = useSelector((state: RootState) => state.cardsSlice.cardsByList);
  const checklistsByCard = useSelector((state: RootState) => state.checklistsSlice.checklistsByCard);
  const itemsByChecklist = useSelector((state: RootState) => state.checkItemsSlice.itemsByChecklist);

  // Board state
  const [isEditingBoardName, setIsEditingBoardName] = useState(false);
  const [boardNameDraft, setBoardNameDraft] = useState('');

  // Lists state
  const [listsLoading, setListsLoading] = useState(true);
  const [searchValue, setSearchValue] = useState('');

  const [activeListId, setActiveListId] = useState<string | null>(null);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [savingList, setSavingList] = useState(false);

  const [editingListId, setEditingListId] = useState<string | null>(null);
  const [listNameDraft, setListNameDraft] = useState('');
  const [deletingListId, setDeletingListId] = useState<string | null>(null);

  const [cardName, setCardName] = useState('');
  const [saving, setSaving] = useState(false);

  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [cardNameDraft, setCardNameDraft] = useState('');
  const [deletingCardId, setDeletingCardId] = useState<string | null>(null);

  // Card details modal state
  const [selectedCard, setSelectedCard] = useState<(Card & { listName: string }) | null>(null);
  const [checklistsLoading, setChecklistsLoading] = useState(false);

  // FETCH BOARD DATA
  useEffect(() => {
    let isActive = true;
    if (!boardId) return () => {
      isActive = false;
    };

    const fetchBoardData = async () => {
      setListsLoading(true);
      setSelectedCard(null);
      setChecklistsLoading(false);

      dispatch(clearBoard());
      dispatch(clearLists());
      dispatch(clearCards());
      dispatch(clearChecklists());
      dispatch(clearItems());

      try {
        const [listsData, cardsData, boardData] =
          await Promise.all([
            getLists(boardId),
            getCards(boardId),
            getBoardById(boardId),
          ]);

        if (!isActive) return;

        dispatch(setLists(listsData));
        dispatch(setBoard(boardData));

        const groupedCards: Record<string, Card[]> = {};
        cardsData.forEach(card => {
          const existingCards = groupedCards[card.listId] || [];
          groupedCards[card.listId] = [...existingCards, card];
        });

        Object.entries(groupedCards).forEach(([listId, listCards]) => {
          dispatch(setCards({ listId, cards: listCards || [] }));
        });

      } catch (error) {
        if (isActive) {
          console.error('Failed to fetch board data:', error);
          message.error('Failed to fetch board data');
        }
      } finally {
        if (isActive) {
          setListsLoading(false);
        }
      }
    };

    fetchBoardData();

    return () => {
      isActive = false;
    };
  }, [boardId, dispatch]);

  // CLICK OUTSIDE AND ESCAPE HANDLERS
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        activeListId &&
                addCardRef.current &&
                (event.target instanceof Node &&
                  !addCardRef.current.contains(event.target))
      ) {
        setActiveListId(null);
        setCardName('');
      }

      if (
        isAddingList &&
                addListRef.current &&
                (event.target instanceof Node &&
                  !addListRef.current.contains(event.target))
      ) {
        setIsAddingList(false);
        setNewListName('');
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveListId(null);
        setCardName('');

        setIsAddingList(false);
        setNewListName('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [activeListId, isAddingList]);

  // BOARD OPERATIONS
  const handleSaveBoardName = async () => {
    if (!boardId) return;
    const newName = boardNameDraft.trim();

    setIsEditingBoardName(false);

    if (!board || !newName || newName === board.name) return;

    try {
      const updatedBoard = await updateBoardName(boardId, newName);

      dispatch(setBoard({
        ...board,
        name: updatedBoard.name,
      }));
      dispatch(updateBoardInStore({
        boardId,
        updates: { name: updatedBoard.name },
      }));

    } catch (error) {
      console.error('Failed to rename board:', error);
      message.error('Failed to rename board');
    }
  };

  // LIST OPERATIONS
  const handleAddList = async () => {
    if (!boardId) return;
    if (!newListName.trim()) return;

    try {
      setSavingList(true);

      const newList = await createList(
        newListName.trim(),
        boardId,
      );

      dispatch(addList(newList));

      setNewListName('');
      setIsAddingList(false);

    } catch (error) {
      console.error('Failed to create list:', error);
      message.error('Failed to create list');
    } finally {
      setSavingList(false);
    }
  };

  const handleSaveListName = async (listId: string) => {
    const newName = listNameDraft.trim();

    setEditingListId(null);

    if (!newName) return;

    try {
      const updatedList = await updateListName(listId, newName);

      dispatch(updateList({
        listId,
        updates: { name: updatedList.name },
      }));

    } catch (error) {
      console.error('Failed to rename list:', error);
      message.error('Failed to rename list');
    }
  };

  const handleDeleteList = async (listId: string) => {
    try {
      setDeletingListId(listId);

      const cardsInList = cardsByList[listId] || [];
      await archiveList(listId);

      dispatch(removeList(listId));
      dispatch(clearCardsForList(listId));

      cardsInList.forEach(card => {
        const cardChecklists = checklistsByCard[card.id] || [];
        dispatch(clearChecklistsForCard(card.id));
        cardChecklists.forEach(checklist => {
          dispatch(clearItemsForChecklist(checklist.id));
        });
      });

      if (activeListId === listId) {
        setActiveListId(null);
        setCardName('');
      }

      if (editingListId === listId) {
        setEditingListId(null);
        setListNameDraft('');
      }

    } catch (error) {
      console.error('Failed to delete list:', error);
      message.error('Failed to delete list');
    } finally {
      setDeletingListId(null);
    }
  };

  // CARD OPERATIONS
  const handleAddCard = async () => {
    if (!cardName.trim() || !activeListId) return;

    try {
      setSaving(true);

      const newCard = await createCard(
        cardName.trim(),
        activeListId,
      );

      dispatch(addCard({
        listId: activeListId,
        card: newCard,
      }));

      setCardName('');
      setActiveListId(null);

    } catch (error) {
      console.error('Failed to create card:', error);
      message.error('Failed to create card');
    } finally {
      setSaving(false);
    }
  };

  // UPDATE CARD
  const handleSaveCardName = async (cardId: string) => {
    const newName = cardNameDraft.trim();

    setEditingCardId(null);

    if (!newName) return;

    try {
      const updatedCard = await updateCardName(cardId, newName);

      dispatch(updateCard({
        cardId,
        updates: { name: updatedCard.name },
      }));

    } catch (error) {
      console.error('Failed to rename card:', error);
      message.error('Failed to rename card');
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    try {
      setDeletingCardId(cardId);

      await deleteCard(cardId);

      const cardChecklists = checklistsByCard[cardId] || [];
      dispatch(removeCard(cardId));
      dispatch(clearChecklistsForCard(cardId));
      cardChecklists.forEach(checklist => {
        dispatch(clearItemsForChecklist(checklist.id));
      });

    } catch (error) {
      console.error('Failed to delete card:', error);
      message.error('Failed to delete card');
    } finally {
      setDeletingCardId(null);
    }
  };

  // CARD DETAILS AND CHECKLIST OPERATIONS
  const handleOpenCard = async (card: Card, list: List) => {
    setSelectedCard({
      ...card,
      listName: list.name,
    });

    setChecklistsLoading(true);

    try {
      const data = await getCardChecklists(card.id);

      const checklistRecords: CheckList[] = data.map(checklist => {
        const checklistRecord = { ...checklist };

        delete checklistRecord.checkItems;

        return checklistRecord;
      });

      dispatch(setChecklists({
        cardId: card.id,
        checklists: checklistRecords,
      }));

      data.forEach(checklist => {
        dispatch(setItems({
          checklistId: checklist.id,
          items: checklist.checkItems || [],
        }));
      });

    } catch (error) {
      console.error('Failed to fetch checklists:', error);
      message.error('Failed to fetch checklists');
    } finally {
      setChecklistsLoading(false);
    }
  };

  const handleAddChecklist = async (name: string) => {
    if (!selectedCard) return;

    try {
      const newChecklist = await createChecklist(selectedCard.id, name);

      const { checkItems = [], ...checklistRecord } = newChecklist;
      dispatch(addChecklist({
        cardId: selectedCard.id,
        checklist: checklistRecord,
      }));
      dispatch(setItems({
        checklistId: newChecklist.id,
        items: checkItems,
      }));
    } catch (error) {
      console.error('Failed to create checklist:', error);
      message.error('Failed to create checklist');
    }
  };

  const handleAddChecklistItem = async (checklistId: string, name: string): Promise<boolean> => {
    if (!selectedCard) return false;

    try {
      const newItem = await createChecklistItem(
        checklistId,
        name,
      );

      dispatch(addItem({
        checklistId,
        item: newItem,
      }));

      return true;
    } catch (error) {
      console.error('Failed to create checklist item:', error);
      message.error('Failed to create checklist item');
      return false;
    }
  };

  const handleToggleChecklistItem = async (checkItemId: string, state: CheckItem['state']) => {
    if (!selectedCard) return;

    const checklist = (checklistsByCard[selectedCard.id] || []).find(
      item => (itemsByChecklist[item.id] || []).some(
        checkItem => checkItem.id === checkItemId,
      ),
    );
    const checkItem = checklist
      ? (itemsByChecklist[checklist.id] || []).find(
        item => item.id === checkItemId,
      )
      : null;

    if (!checklist || !checkItem) return;

    const previousState = checkItem.state;
    dispatch(updateItem({
      checklistId: checklist.id,
      itemId: checkItemId,
      state,
    }));

    try {
      await updateCardCheckItem(
        selectedCard.id,
        checkItemId,
        state,
      );
    } catch (error) {
      dispatch(updateItem({
        checklistId: checklist.id,
        itemId: checkItemId,
        state: previousState,
        expectedState: state,
      }));
      console.error('Failed to update checklist item:', error);
      message.error('Failed to update checklist item');
    }
  };

  const handleDeleteChecklist = async (checklistId: string) => {
    if (!selectedCard) return;
    try {
      await deleteChecklist(checklistId);

      dispatch(removeChecklist({
        cardId: selectedCard.id,
        checklistId,
      }));

      dispatch(clearItemsForChecklist(checklistId));
    } catch (error) {
      console.error('Failed to delete checklist:', error);
    }
  };

  // Rebuild the nested shape expected by CardDetailsModal from the two Redux slices.
  const cardChecklists = selectedCard
    ? (checklistsByCard[selectedCard.id] || []).map(checklist => ({
      ...checklist,
      checkItems: itemsByChecklist[checklist.id] || [],
    }))
    : [];

  // RENDER
  const normalizedSearch = searchValue.trim().toLowerCase();
  const filteredLists = lists.filter(list =>
    list.name.toLowerCase().includes(normalizedSearch),
  );

  return (
    <Layout>
      <Helmet>
        <title>
          {board?.name
            ? `Trello - ${board.name}`
            : 'Trello - Board'}
        </title>
      </Helmet>

      <AppHeader
        onBoardsClick={() => navigate('/home')}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      <Content
        style={{
          minHeight: 'calc(100vh - 55px)',
          backgroundColor: board?.backgroundColor || '#086AA5',
          backgroundImage: board?.backgroundImage
            ? `url("${board.backgroundImage}")`
            : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          padding: 24,
          overflowX: 'auto',
          overflowY: 'hidden',
        }}
      >
        {/* Board title */}
        <div
          style={{
            color: '#ffffff',
            fontSize: 20,
            fontWeight: 600,
            margin: '0 0 16px 5px',
            minHeight: 32,
          }}
        >
          {isEditingBoardName ? (
            <Input
              autoFocus
              size="middle"
              value={boardNameDraft}
              onChange={(event) =>
                setBoardNameDraft(event.target.value)
              }
              onPressEnter={(event) =>
                event.currentTarget.blur()
              }
              onBlur={() => {
                if (cancelBoardBlurRef.current) {
                  cancelBoardBlurRef.current = false;
                  return;
                }

                handleSaveBoardName();
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  cancelBoardBlurRef.current = true;
                  setIsEditingBoardName(false);
                  setBoardNameDraft('');
                  event.currentTarget.blur();
                }
              }}
              onClick={(event) => event.stopPropagation()}
              style={{
                maxWidth: 200,
                fontSize: 20,
                fontWeight: 600,
              }}
            />
          ) : (
            <span
              onClick={() => {
                if (!board) return;

                setBoardNameDraft(board.name);
                setIsEditingBoardName(true);
              }}
              style={{ cursor: 'pointer' }}
            >
              {board?.name || 'Loading board...'}
            </span>
          )}
        </div>

        {/* Lists */}
        <Flex
          align="flex-start"
          gap={16}
          style={{
            width: 'max-content',
            minWidth: '100%',
          }}
        >
          {filteredLists.map(list => (
            <BoardList
              key={list.id}
              list={list}
              cards={cardsByList[list.id] || []}
              editingListId={editingListId}
              listNameDraft={listNameDraft}
              cancelListBlurRef={cancelListBlurRef}
              editingCardId={editingCardId}
              cardNameDraft={cardNameDraft}
              cancelCardBlurRef={cancelCardBlurRef}
              activeListId={activeListId}
              cardName={cardName}
              saving={saving}
              addCardRef={addCardRef}

              onListDraftChange={setListNameDraft}
              onSaveListName={handleSaveListName}
              onStartEditingList={(selectedList) => {
                setEditingListId(selectedList.id);
                setListNameDraft(selectedList.name);
              }}
              onCancelEditingList={() => {
                setEditingListId(null);
                setListNameDraft('');
              }}

              onCardDraftChange={setCardNameDraft}
              onSaveCardName={handleSaveCardName}
              onStartEditingCard={(selectedCard) => {
                setEditingCardId(selectedCard.id);
                setCardNameDraft(selectedCard.name);
              }}
              onCancelEditingCard={() => {
                setEditingCardId(null);
                setCardNameDraft('');
              }}

              onCardNameChange={setCardName}
              onAddCard={handleAddCard}
              onStartAddingCard={setActiveListId}
              onDeleteCard={handleDeleteCard}
              deletingCardId={deletingCardId}
              onOpenCard={handleOpenCard}
              onDeleteList={handleDeleteList}
              deletingList={deletingListId === list.id}
              onCancelAddingCard={() => {
                setActiveListId(null);
                setCardName('');
              }}
            />
          ))}

          {/* Add List */}
          {!listsLoading && (
            <AddListForm
              containerRef={addListRef}
              isAdding={isAddingList}
              name={newListName}
              saving={savingList}
              onNameChange={setNewListName}
              onAdd={handleAddList}
              onStartAdding={() => setIsAddingList(true)}
              onCancel={() => {
                setIsAddingList(false);
                setNewListName('');
              }}
            />
          )}
        </Flex>
      </Content>

      {/* Card Details Modal */}
      <CardDetailsModal
        open={Boolean(selectedCard)}
        card={selectedCard}
        checklists={cardChecklists}
        loading={checklistsLoading}
        onClose={() => {
          setSelectedCard(null);
        }}
        onAddChecklist={handleAddChecklist}
        onAddChecklistItem={handleAddChecklistItem}
        onToggleChecklistItem={handleToggleChecklistItem}
        onDeleteChecklist={handleDeleteChecklist}
      />
    </Layout>
  );
};

export default BoardPage;
