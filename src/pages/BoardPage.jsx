
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Flex, Layout, Input } from 'antd';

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
    deleteCard
} from '../services/trelloService';

import AppHeader from '../components/AppHeader';
import BoardList from '../components/BoardList';
import AddListForm from '../components/AddListForm';
import CardDetailsModal from '../components/CardDetailsModal';

const { Content } = Layout;

const BoardPage = () => {
    const { boardId } = useParams();
    const navigate = useNavigate();

    // Refs
    const addCardRef = useRef(null);
    const addListRef = useRef(null);

    const cancelListBlurRef = useRef(false);
    const cancelCardBlurRef = useRef(false);
    const cancelBoardBlurRef = useRef(false);

    // Board state
    const [board, setBoard] = useState(null);
    const [isEditingBoardName, setIsEditingBoardName] = useState(false);
    const [boardNameDraft, setBoardNameDraft] = useState('');

    // Lists state
    const [lists, setLists] = useState([]);
    const [listsLoading, setListsLoading] = useState(true);
    const [searchValue, setSearchValue] = useState('');

    const [activeListId, setActiveListId] = useState(null);
    const [isAddingList, setIsAddingList] = useState(false);
    const [newListName, setNewListName] = useState('');
    const [savingList, setSavingList] = useState(false);

    const [editingListId, setEditingListId] = useState(null);
    const [listNameDraft, setListNameDraft] = useState('');
    const [deletingListId, setDeletingListId] = useState(null);

    // Cards state
    const [cards, setCards] = useState([]);

    const [cardName, setCardName] = useState('');
    const [saving, setSaving] = useState(false);

    const [editingCardId, setEditingCardId] = useState(null);
    const [cardNameDraft, setCardNameDraft] = useState('');
    const [deletingCardId, setDeletingCardId] = useState(null);

    // Card details modal state
    const [selectedCard, setSelectedCard] = useState(null);
    const [cardChecklists, setCardChecklists] = useState([]);
    const [checklistsLoading, setChecklistsLoading] = useState(false);

    // ==========================================
    // FETCH BOARD DATA
    // ==========================================

    useEffect(() => {
        let isActive = true;

        const fetchBoardData = async () => {
            setListsLoading(true);
            setBoard(null);
            setLists([]);
            setCards([]);

            try {
                const [listsData, cardsData, boardData] =
                    await Promise.all([
                        getLists(boardId),
                        getCards(boardId),
                        getBoardById(boardId)
                    ]);

                if (!isActive) return;

                setLists(listsData);
                setCards(cardsData);
                setBoard(boardData);

            } catch (error) {
                if (isActive) {
                    console.error('Failed to fetch board data:', error);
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
    }, [boardId]);

    // ==========================================
    // CLICK OUTSIDE AND ESCAPE HANDLERS
    // ==========================================

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                activeListId &&
                addCardRef.current &&
                !addCardRef.current.contains(event.target)
            ) {
                setActiveListId(null);
                setCardName('');
            }

            if (
                isAddingList &&
                addListRef.current &&
                !addListRef.current.contains(event.target)
            ) {
                setIsAddingList(false);
                setNewListName('');
            }
        };

        const handleEscape = (event) => {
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

    // ==========================================
    // BOARD OPERATIONS
    // ==========================================

    const handleSaveBoardName = async () => {
        const newName = boardNameDraft.trim();

        setIsEditingBoardName(false);

        if (!newName || newName === board?.name) return;

        try {
            const updatedBoard = await updateBoardName(boardId, newName);

            setBoard(previousBoard => ({
                ...previousBoard,
                name: updatedBoard.name
            }));

        } catch (error) {
            console.error('Failed to rename board:', error);
        }
    };

    // ==========================================
    // LIST OPERATIONS
    // ==========================================

    const handleAddList = async () => {
        if (!newListName.trim()) return;

        try {
            setSavingList(true);

            const newList = await createList(
                newListName.trim(),
                boardId
            );

            setLists(previousLists => [
                ...previousLists,
                newList
            ]);

            setNewListName('');
            setIsAddingList(false);

        } catch (error) {
            console.error('Failed to create list:', error);
        } finally {
            setSavingList(false);
        }
    };

    const handleSaveListName = async (listId) => {
        const newName = listNameDraft.trim();

        setEditingListId(null);

        if (!newName) return;

        try {
            const updatedList = await updateListName(listId, newName);

            setLists(previousLists =>
                previousLists.map(list =>
                    list.id === listId
                        ? { ...list, name: updatedList.name }
                        : list
                )
            );

        } catch (error) {
            console.error('Failed to rename list:', error);
        }
    };

    const handleDeleteList = async (listId) => {
        try {
            setDeletingListId(listId);

            await archiveList(listId);

            setLists(previousLists =>
                previousLists.filter(list => list.id !== listId)
            );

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
        } finally {
            setDeletingListId(null);
        }
    };

    // ==========================================
    // CARD OPERATIONS
    // ==========================================

    const handleAddCard = async () => {
        if (!cardName.trim() || !activeListId) return;

        try {
            setSaving(true);

            const newCard = await createCard(
                cardName.trim(),
                activeListId
            );

            setCards(previousCards => [
                ...previousCards,
                newCard
            ]);

            setCardName('');
            setActiveListId(null);

        } catch (error) {
            console.error('Failed to create card:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleSaveCardName = async (cardId) => {
        const newName = cardNameDraft.trim();

        setEditingCardId(null);

        if (!newName) return;

        try {
            const updatedCard = await updateCardName(cardId, newName);

            setCards(previousCards =>
                previousCards.map(card =>
                    card.id === cardId
                        ? { ...card, name: updatedCard.name }
                        : card
                )
            );

        } catch (error) {
            console.error('Failed to rename card:', error);
        }
    };

    const handleDeleteCard = async (cardId) => {
        try {
            setDeletingCardId(cardId);

            await deleteCard(cardId);

            setCards(previousCards =>
                previousCards.filter(card => card.id !== cardId)
            );

        } catch (error) {
            console.error('Failed to delete card:', error);
        } finally {
            setDeletingCardId(null);
        }
    };

    // ==========================================
    // CARD DETAILS AND CHECKLIST OPERATIONS
    // ==========================================

    const handleOpenCard = async (card, list) => {
        setSelectedCard({
            ...card,
            listName: list.name
        });

        setCardChecklists([]);
        setChecklistsLoading(true);

        try {
            const data = await getCardChecklists(card.id);

            setCardChecklists(data);

        } catch (error) {
            console.error('Failed to fetch checklists:', error);
        } finally {
            setChecklistsLoading(false);
        }
    };

    const handleAddChecklist = async (name) => {
        if (!selectedCard) return;

        try {
            await createChecklist(selectedCard.id, name);

            const updatedChecklists = await getCardChecklists(
                selectedCard.id
            );

            setCardChecklists(updatedChecklists);

        } catch (error) {
            console.error('Failed to create checklist:', error);
        }
    };

    const handleAddChecklistItem = async (checklistId, name) => {
        if (!selectedCard) return false;

        try {
            const newItem = await createChecklistItem(
                checklistId,
                name
            );

            setCardChecklists(previousChecklists =>
                previousChecklists.map(checklist =>
                    checklist.id === checklistId
                        ? {
                            ...checklist,
                            checkItems: [
                                ...(checklist.checkItems || []),
                                newItem
                            ]
                        }
                        : checklist
                )
            );

            return true;

        } catch (error) {
            console.error('Failed to create checklist item:', error);
            return false;
        }
    };

    const handleToggleChecklistItem = async (checkItemId, state) => {
        if (!selectedCard) return;

        try {
            await updateCardCheckItem(
                selectedCard.id,
                checkItemId,
                state
            );

            setCardChecklists(previousChecklists =>
                previousChecklists.map(checklist => ({
                    ...checklist,
                    checkItems: checklist.checkItems?.map(item =>
                        item.id === checkItemId
                            ? { ...item, state }
                            : item
                    )
                }))
            );

        } catch (error) {
            console.error('Failed to update checklist item:', error);
        }
    };

    const handleDeleteChecklist = async (checklistId) => {
        try {
            await deleteChecklist(checklistId);

            setCardChecklists(previousChecklists =>
                previousChecklists.filter(
                    checklist => checklist.id !== checklistId
                )
            );

        } catch (error) {
            console.error('Failed to delete checklist:', error);
        }
    };

    // ==========================================
    // RENDER
    // ==========================================

    const normalizedSearch = searchValue.trim().toLowerCase();
    const filteredLists = lists.filter(list =>
        list.name.toLowerCase().includes(normalizedSearch)
    );

    return (
        <Layout>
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
                    overflowY: 'hidden'
                }}
            >
                {/* Board title */}
                <div
                    style={{
                        color: '#ffffff',
                        fontSize: 20,
                        fontWeight: 600,
                        margin: '0 0 16px 5px',
                        minHeight: 32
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
                                fontWeight: 600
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
                        minWidth: '100%'
                    }}
                >
                    {filteredLists.map(list => (
                        <BoardList
                            key={list.id}
                            list={list}
                            cards={cards.filter(
                                card => card.listId === list.id
                            )}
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
                    setCardChecklists([]);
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
