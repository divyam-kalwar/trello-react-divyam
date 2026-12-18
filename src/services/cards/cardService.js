import trello from "../../api/trello";

// GET CARDS
export const getCards = async (boardId) => {
    const response = await trello.get(`/boards/${boardId}/cards`);

    return response.data.map(card => ({
        id: card.id,
        name: card.name,
        description: card.desc,
        listId: card.idList
    }));
};

// CREATE CARD
export const createCard = async (name, listId) => {
    const response = await trello.post('/cards', null, {
        params: {
            name,
            idList: listId
        }
    });

    const card = response.data;

    return {
        id: card.id,
        name: card.name,
        listId: card.idList
    };
};

// UPDATE CARD
export const updateCardName = async (cardId, name) => {
    const response = await trello.put(`/cards/${cardId}`, null, {
        params: { name }
    });

    return {
        id: response.data.id,
        name: response.data.name
    };
};

// DELETE CARD
export const deleteCard = async (cardId) => {
    await trello.delete(`/cards/${cardId}`);
};