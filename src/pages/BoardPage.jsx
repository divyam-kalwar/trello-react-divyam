
import { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout, Typography, Button, Input, Flex, Card } from 'antd';
import { AppstoreOutlined, SearchOutlined, PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import {
    getLists,
    getCards,
    getBoardById,
    createCard
} from '../services/trelloService';

const { Header, Content } = Layout;

const BoardPage = () => {
    const { boardId } = useParams();
    const navigate = useNavigate();
    const addCardRef = useRef(null);

    const [activeListId, setActiveListId] = useState(null);
    const [cardName, setCardName] = useState('');
    const [saving, setSaving] = useState(false);

    const [lists, setLists] = useState([]);
    const [cards, setCards] = useState([]);
    const [board, setBoard] = useState(null);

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
            .catch(console.error);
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
        };
    
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setActiveListId(null);
                setCardName('');
            }
        };
    
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
    
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [activeListId]);

    const handleAddCard = async () => {
        if (!cardName.trim() || !activeListId) return;
    
        try {
            setSaving(true);
    
            const newCard = await createCard(cardName.trim(), activeListId);
    
            setCards(prev => [...prev, newCard]);
    
            setCardName('');
            setActiveListId(null);
        } catch (error) {
            console.error('Failed to create card:', error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <Layout>
            <Header
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'relative',
                    height: 55,
                    padding: '0 24px',
                    background: '#086AA5'
                }}
            >
                <Flex align="center" gap={10}>
                    <Button
                        className="header-boards"
                        type="text"
                        onClick={() => navigate('/home')}
                        style={{
                            height: 40,
                            padding: '0 12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            lineHeight: 1,
                            gap: 8,
                            color: 'white',
                            background: 'rgba(255,255,255,0.16)',
                            fontWeight: 600
                        }}
                    >
                        <Flex align="center" gap={8} style={{ lineHeight: 1 }}>
                            <AppstoreOutlined style={{ display: 'block', fontSize: 20 }} />
                            <span style={{ lineHeight: 1, transform: 'translateY(2px)' }}>Boards</span>
                        </Flex>
                    </Button>

                    <Input
                        className="header-search"
                        placeholder="Search..."
                        suffix={<SearchOutlined />}
                        style={{
                            width: 250,
                            height: 40,
                            background: 'rgba(255,255,255,0.16)',
                            color: 'white'
                        }}
                    />
                </Flex>

                <Typography.Title
                    level={3}
                    style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        fontFamily: 'Great Vibes, cursive',
                        fontSize: 35,
                        color: 'white',
                        margin: 0
                    }}
                >
                    Trello
                </Typography.Title>
            </Header>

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
                        margin: '0 0 16px 5px'
                    }}
                >
                    {board?.name || 'Loading board...'}
                </div>

                <Flex
                    align="flex-start"
                    gap={16}
                    style={{ width: 'max-content', minWidth: '100%' }}
                >
                    {lists.map((list) => {
                        const listCards = cards.filter(
                            (card) => card.listId === list.id
                        );

                        return (
                            <Card
                                key={list.id}
                                variant="borderless"
                                style={{
                                    flex: '0 0 280px',
                                    background: '#f1f2f4',
                                    borderRadius: 10,
                                    maxHeight: 'calc(100vh - 110px)',
                                    overflowY: 'auto'
                                }}
                                styles={{
                                    body: { padding: '14px 16px 10px' }
                                }}
                            >
                                <Flex
                                    align="center"
                                    justify="space-between"
                                    style={{ marginBottom: 10 }}
                                >
                                    <Typography.Title
                                        level={5}
                                        style={{ margin: 0, fontSize: 16 }}
                                    >
                                        {list.name}
                                    </Typography.Title>

                                    <span>{listCards.length}</span>
                                </Flex>

                                {listCards.map((card) => (
                                    <Card
                                        key={card.id}
                                        variant="borderless"
                                        hoverable
                                        size="small"
                                        style={{
                                            marginBottom: 8,
                                            borderRadius: 8
                                        }}
                                        styles={{
                                            body: { padding: 12 }
                                        }}
                                        
                                    >
                                        <Flex align="center" justify="space-between">
                                            <span>{card.name}</span>
                                            <DeleteOutlined style={{ cursor: 'pointer', color: '#6b778c' }} />
                                        </Flex>
                                    </Card>
                                ))}

                                {activeListId === list.id ? (
                                    <div ref={addCardRef}>
                                        <Flex vertical gap={8}>
                                            <Input
                                                autoFocus
                                                placeholder="Enter a title or paste a link"
                                                value={cardName}
                                                onChange={(e) => setCardName(e.target.value)}
                                                onPressEnter={handleAddCard}
                                            />

                                            <Flex align="center" gap={8}>
                                                <Button
                                                    type="primary"
                                                    loading={saving}
                                                    onClick={handleAddCard}
                                                >
                                                    Add card
                                                </Button>

                                                <Button
                                                    type="text"
                                                    onClick={() => {
                                                        setActiveListId(null);
                                                        setCardName('');
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                            </Flex>
                                        </Flex>
                                    </div>
                                ) : (
                                    <Flex
                                        align="center"
                                        gap={8}
                                        style={{ color: '#44546f', cursor: 'pointer' }}
                                        onClick={() => setActiveListId(list.id)}
                                    >
                                        <PlusOutlined />
                                        Add a card
                                    </Flex>
                                )}
                            </Card>
                        );
                    })}
                </Flex>
            </Content>
        </Layout>
    );
};

export default BoardPage;
