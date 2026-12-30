export interface Card {
  id: string;
  name: string;
  description?: string | undefined;
  listId: string;
}

export type CreateCard = Pick<Card, 'id' | 'name' | 'listId'>;

export type UpdateCard = Pick<Card, 'id' | 'name'>;