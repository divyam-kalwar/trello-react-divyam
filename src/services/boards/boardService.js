import trello from "../../api/trello";
import boardBackgrounds from "../../data/boardBackgrounds";

// BACKGROUND GALLERY
export const getBoardBackgrounds = () => {
    return boardBackgrounds;
};

// UPLOAD SELECTED BACKGROUND TO TRELLO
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

// CREATE BOARD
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

// GET BOARDS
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

// DELETE BOARD
export const deleteBoard = async (boardId) => {
    await trello.delete(`/boards/${boardId}`);
};

// GET BOARD BY ID
export const getBoardById = async (boardId) => {
    const response = await trello.get(`/boards/${boardId}`);

    return {
        id: response.data.id,
        name: response.data.name,
        backgroundImage: response.data.prefs.backgroundImage,
        backgroundColor: response.data.prefs.backgroundColor
    };
};

// UPDATE BOARD NAME
export const updateBoardName = async (boardId, name) => {
    const response = await trello.put(`/boards/${boardId}`, null, {
        params: { name }
    });

    return {
        id: response.data.id,
        name: response.data.name
    };
};