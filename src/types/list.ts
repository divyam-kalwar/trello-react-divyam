export interface List {
    id: string;
    name: string;
    boardId: string;
    pos: number;
}

export type ListUpdate = Pick<List, 'id' | 'name'>;