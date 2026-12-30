import trello from '../../api/trello';
import type { Card } from '../../types/card';

interface TrelloCard {
  id: string;
  name: string;
  desc?: string;
  idList: string;
}

// GET CARDS
export const getCards = async (boardId: string) => {
  const response = await trello.get<TrelloCard[]>(`/boards/${boardId}/cards`);

  return response.data.map<Card>(card => ({
    id: card.id,
    name: card.name,
    description: card.desc,
    listId: card.idList,
  }));
};

// CREATE CARD
export const createCard = async (name: string, listId: string): Promise<Card> => {
  const response = await trello.post<TrelloCard>('/cards', null, {
    params: {
      name,
      idList: listId,
    },
  });

  const card = response.data;

  return {
    id: card.id,
    name: card.name,
    listId: card.idList,
  };
};

// UPDATE CARD
export const updateCardName = async (cardId: string, name: string) => {
  const response = await trello.put<{ id: string; name: string }>(`/cards/${cardId}`, null, {
    params: { name },
  });

  return {
    id: response.data.id,
    name: response.data.name,
  };
};

// DELETE CARD
export const deleteCard = async (cardId: string) => {
  await trello.delete(`/cards/${cardId}`);
};