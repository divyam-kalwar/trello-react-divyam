import trello from "../../api/trello";

// GET LISTS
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

// CREATE LIST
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

// UPDATE LIST
export const updateListName = async (listId, name) => {
    const response = await trello.put(`/lists/${listId}`, null, {
        params: { name }
    });

    return {
        id: response.data.id,
        name: response.data.name
    };
};

// ARCHIVE LIST
export const archiveList = async (listId) => {
    const response = await trello.put(`/lists/${listId}/closed`, null, {
        params: { value: true }
    });

    return response.data;
};