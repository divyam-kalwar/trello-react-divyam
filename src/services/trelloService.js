
import trello from '../api/trello.js';
import boardBackgrounds from '../data/boardBackgrounds';

// ==========================================
// BOARDS
// ==========================================

export const getBoards = async () => {
    const response = await trello.get('/members/me/boards');

    return response.data.map(board => ({
        id: board.id,
        name: board.name,
        backgroundId: board.prefs.background,
        backgroundImage: board.prefs.backgroundImage,
        backgroundColor: board.prefs.backgroundColor
    }));
};

// ==========================================
// BACKGROUND GALLERY
// ==========================================

export const getBoardBackgrounds = () => {
    return boardBackgrounds;
};

// ==========================================
// UPLOAD SELECTED BACKGROUND TO TRELLO
// ==========================================

export const uploadBoardBackground = async (imageUrl) => {
    const imageResponse = await fetch(imageUrl);

    if (!imageResponse.ok) {
        throw new Error('Could not download the selected background image.');
    }

    const imageBlob = await imageResponse.blob();

    const formData = new FormData();

    formData.append(
        'file',
        imageBlob,
        'board-background.jpg'
    );

    const response = await trello.post(
        '/members/me/customBoardBackgrounds',
        formData
    );

    return response.data;
};

// ==========================================
// CREATE BOARD
// ==========================================

export const createBoard = async (name, backgroundUrl) => {
    const uploadedBackground = await uploadBoardBackground(backgroundUrl);

    const response = await trello.post('/boards', null, {
        params: {
            name,
            prefs_background: uploadedBackground.id
        }
    });

    const board = response.data;

    return {
        id: board.id,
        name: board.name,
        backgroundId: board.prefs.background,
        backgroundImage: board.prefs.backgroundImage,
        backgroundColor: board.prefs.backgroundColor
    };
};

export const deleteBoard = async (boardId) => {
    await trello.delete(`/boards/${boardId}`);
};

// ==========================================
// LISTS
// ==========================================

export const getLists = async (boardId) => {
    const response = await trello.get(`/boards/${boardId}/lists`);

    return response.data
        .map(list => ({
            id: list.id,
            name: list.name,
            boardId: list.idBoard,
            pos: list.pos
        }))
        .sort((a, b) => a.pos - b.pos);
};

export const createList = async (name, boardId) => {
    const response = await trello.post('/lists', null, {
        params: {
            name,
            idBoard: boardId,
            pos: 'bottom'
        }
    });

    const list = response.data;

    return {
        id: list.id,
        name: list.name,
        boardId: list.idBoard,
        pos: list.pos
    };
};

export const updateListName = async (listId, name) => {
    const response = await trello.put(`/lists/${listId}`, null, {
        params: { name }
    });

    return {
        id: response.data.id,
        name: response.data.name
    };
};

export const archiveList = async (listId) => {
    const response = await trello.put(`/lists/${listId}/closed`, null, {
        params: { value: true }
    });

    return response.data;
};

// ==========================================
// CARDS
// ==========================================

export const getCards = async (boardId) => {
    const response = await trello.get(`/boards/${boardId}/cards`);

    return response.data.map(card => ({
        id: card.id,
        name: card.name,
        description: card.desc,
        listId: card.idList
    }));
};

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

export const updateCardName = async (cardId, name) => {
    const response = await trello.put(`/cards/${cardId}`, null, {
        params: { name }
    });

    return {
        id: response.data.id,
        name: response.data.name
    };
};

export const deleteCard = async (cardId) => {
    await trello.delete(`/cards/${cardId}`);
};

// ==========================================
// BOARD DETAILS
// ==========================================

export const getBoardById = async (boardId) => {
    const response = await trello.get(`/boards/${boardId}`);

    return {
        id: response.data.id,
        name: response.data.name,
        backgroundImage: response.data.prefs.backgroundImage,
        backgroundColor: response.data.prefs.backgroundColor
    };
};

export const updateBoardName = async (boardId, name) => {
    const response = await trello.put(`/boards/${boardId}`, null, {
        params: { name }
    });

    return {
        id: response.data.id,
        name: response.data.name
    };
};

// ==========================================
// CHECKLISTS
// ==========================================

export const getCardChecklists = async (cardId) => {
    const response = await trello.get(
        `/cards/${cardId}/checklists`,
        {
            params: { checkItems: 'all' }
        }
    );

    return response.data;
};

export const createChecklist = async (cardId, name) => {
    const response = await trello.post(
        `/cards/${cardId}/checklists`,
        null,
        {
            params: { name }
        }
    );

    return response.data;
};

export const createChecklistItem = async (checklistId, name) => {
    const response = await trello.post(
        `/checklists/${checklistId}/checkItems`,
        null,
        {
            params: { name }
        }
    );

    return response.data;
};

export const updateCardCheckItem = async (cardId, checkItemId, state) => {
    const response = await trello.put(
        `/cards/${cardId}/checkItem/${checkItemId}`,
        null,
        {
            params: { state }
        }
    );

    return response.data;
};

export const deleteChecklist = async (checklistId) => {
    await trello.delete(`/checklists/${checklistId}`);
};
