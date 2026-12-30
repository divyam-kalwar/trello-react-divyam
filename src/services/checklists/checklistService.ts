import trello from '../../api/trello';
import type { ChecklistResponse } from '../../types/checklist';
import type { CheckItem } from '../../types/checkItem';

// GET CHECKLISTS
export const getCardChecklists = async (cardId: string) => {
  const response = await trello.get<ChecklistResponse[]>(
    `/cards/${cardId}/checklists`,
    {
      params: { checkItems: 'all' },
    },
  );

  return response.data;
};

// CREATE CHECKLIST
export const createChecklist = async (cardId: string, name: string) => {
  const response = await trello.post<ChecklistResponse>(
    `/cards/${cardId}/checklists`,
    null,
    {
      params: { name },
    },
  );

  return response.data;
};

// CREATE CHECKLIST ITEM
export const createChecklistItem = async (checklistId: string, name: string) => {
  const response = await trello.post<CheckItem>(
    `/checklists/${checklistId}/checkItems`,
    null,
    {
      params: { name },
    },
  );

  return response.data;
};

// UPDATE CHECKLIST ITEM
export const updateCardCheckItem = async (cardId: string, checkItemId: string, state: CheckItem["state"]) => {
  const response = await trello.put<CheckItem>(
    `/cards/${cardId}/checkItem/${checkItemId}`,
    null,
    {
      params: { state },
    },
  );

  return response.data;
};

// DELETE CHECKLIST
export const deleteChecklist = async (checklistId: string): Promise<void> => {
  await trello.delete(`/checklists/${checklistId}`);
};