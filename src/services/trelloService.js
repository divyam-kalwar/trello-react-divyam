import trello from "../api/trello.js";

export const getBoards = async () => {
    const response = await trello.get("/members/me/boards");

    return response.data.map((board) => ({
        id: board.id,
        name: board.name,
        backgroundImage: board.prefs.backgroundImage,
        backgroundColor: board.prefs.backgroundColor
    }));
};