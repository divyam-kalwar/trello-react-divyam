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
    const addCardRef = useRef(null);
    const addListRef = useRef(null);
    const cancelListBlurRef = useRef(false);
    const cancelCardBlurRef = useRef(false);

    const [activeListId, setActiveListId] = useState(null);
    const [cardName, setCardName] = useState('');
    const [saving, setSaving] = useState(false);
    const [isAddingList, setIsAddingList] = useState(false);
    const [newListName, setNewListName] = useState('');
    const [savingList, setSavingList] = useState(false);
    const [listsLoading, setListsLoading] = useState(true);
    const [lists, setLists] = useState([]);
    const [cards, setCards] = useState([]);
    const [board, setBoard] = useState(null);
    const [editingListId, setEditingListId] = useState(null);
    const [listNameDraft, setListNameDraft] = useState('');
    const [editingCardId, setEditingCardId] = useState(null);
    const [cardNameDraft, setCardNameDraft] = useState('');
    const [isEditingBoardName, setIsEditingBoardName] = useState(false);
    const [boardNameDraft, setBoardNameDraft] = useState('');
    const [deletingCardId, setDeletingCardId] = useState(null);
    const [selectedCard, setSelectedCard] = useState(null);
    const [cardChecklists, setCardChecklists] = useState([]);
    const [checklistsLoading, setChecklistsLoading] = useState(false);

    const cancelBoardBlurRef = useRef(false);

    useEffect(() => {
        Promise.all([
            getLists(boardId),
            getCards(boardId),
            getBoardById(boardId)
        ])
            .then(([listsData, cardsData, boardData]) => {
                setLists(listsData);
                setCards(cardsData);
                setBoard(boardData);
            })
            .catch((error) => {
                console.error('Failed to fetch board data:', error);
            })
            .finally(() => {
                setListsLoading(false);
            });
    }, [boardId]);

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

    const handleAddCard = async () => {
        if (!cardName.trim() || !activeListId) return;

        try {
            setSaving(true);
            const newCard = await createCard(cardName.trim(), activeListId);
            setCards(previousCards => [...previousCards, newCard]);
            setCardName('');
            setActiveListId(null);
        } catch (error) {
            console.error('Failed to create card:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleAddList = async () => {
        if (!newListName.trim()) return;

        try {
            setSavingList(true);
            const newList = await createList(newListName.trim(), boardId);
            setLists(previousLists => [...previousLists, newList]);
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

            // Fetch the updated checklists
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
            const newItem = await createChecklistItem(checklistId, name);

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

    return (
        <Layout>
            <AppHeader onBoardsClick={() => navigate('/home')} />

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
                            onChange={(e) => setBoardNameDraft(e.target.value)}
                            onPressEnter={(e) => e.currentTarget.blur()}
                            onBlur={() => {
                                if (cancelBoardBlurRef.current) {
                                    cancelBoardBlurRef.current = false;
                                    return;
                                }

                                handleSaveBoardName();
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                    cancelBoardBlurRef.current = true;
                                    setIsEditingBoardName(false);
                                    setBoardNameDraft('');
                                    e.currentTarget.blur();
                                }
                            }}
                            onClick={(e) => e.stopPropagation()}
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
                            style={{
                                cursor: 'pointer'
                            }}
                        >
                            {board?.name || 'Loading board...'}
                        </span>
                    )}
                </div>

                <Flex
                    align="flex-start"
                    gap={16}
                    style={{ width: 'max-content', minWidth: '100%' }}
                >
                    {lists.map(list => (
                        <BoardList
                            key={list.id}
                            list={list}
                            cards={cards.filter(card => card.listId === list.id)}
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
                            onCancelAddingCard={() => {
                                setActiveListId(null);
                                setCardName('');
                            }}
                        />
                    ))}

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

            <CardDetailsModal
                open={Boolean(selectedCard)}
                card={selectedCard}
                checklists={cardChecklists}
                loading={checklistsLoading}
                onClose={() => setSelectedCard(null)}
                onAddChecklist={handleAddChecklist}
                onAddChecklistItem={handleAddChecklistItem}
                onToggleChecklistItem={handleToggleChecklistItem}
                onDeleteChecklist={handleDeleteChecklist}
            />
        </Layout>
    );
};

export default BoardPage;
