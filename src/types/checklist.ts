import type { CheckItem } from './checkItem';

export interface ChecklistResponse {
    id: string;
    name: string;
    checkItems?: CheckItem[];
}

export type CheckList = Omit<ChecklistResponse, 'checkItems'>;