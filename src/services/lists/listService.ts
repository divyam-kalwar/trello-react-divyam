import trello from '../../api/trello';
import type { List } from '../../types/list';

interface TrelloList {
  id: string;
  name: string;
  idBoard: string;
  pos: number;
}

// GET LISTS
export const getLists = async (boardId: string): Promise<List[]> => {
  const response = await trello.get<TrelloList[]>(`/boards/${boardId}/lists`);

  return response.data
    .map<List>(list => ({
      id: list.id,
      name: list.name,
      boardId: list.idBoard,
      pos: list.pos,
    }))
    .sort((a, b) => a.pos - b.pos);
};

// CREATE LIST
export const createList = async (name: string, boardId: string): Promise<List> => {
  const response = await trello.post<TrelloList>('/lists', null, {
    params: {
      name,
      idBoard: boardId,
      pos: 'bottom',
    },
  });

  const list = response.data;

  return {
    id: list.id,
    name: list.name,
    boardId: list.idBoard,
    pos: list.pos,
  };
};

// UPDATE LIST
export const updateListName = async (listId: string, name: string) => {
  const response = await trello.put<{ id: string; name: string }>(`/lists/${listId}`, null, {
    params: { name },
  });

  return {
    id: response.data.id,
    name: response.data.name,
  };
};

// ARCHIVE LIST
export const archiveList = async (listId: string) => {
  const response = await trello.put(`/lists/${listId}/closed`, null, {
    params: { value: true },
  });

  return response.data;
};