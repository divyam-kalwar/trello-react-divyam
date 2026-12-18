import trello from "../../api/trello";

// GET CHECKLISTS
export const getCardChecklists = async (cardId) => {
    const response = await trello.get(
        `/cards/${cardId}/checklists`,
        {
            params: { checkItems: 'all' }
        }
    );

    return response.data;
};

// CREATE CHECKLIST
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

// CREATE CHECKLIST ITEM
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

// UPDATE CHECKLIST ITEM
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

// DELETE CHECKLIST
export const deleteChecklist = async (checklistId) => {
    await trello.delete(`/checklists/${checklistId}`);
};