import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { List } from '../types/list';

interface ListsState {
  lists: List[];
}

const initialState: ListsState = { lists: [] };

const listSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    setLists: (state, action: PayloadAction<List[]>) => {
      state.lists = action.payload;
    },
    addList: (state, action: PayloadAction<List>) => {
      state.lists.push(action.payload);
    },
    updateList: (state, action: PayloadAction<{ listId: string; updates: Partial<List> }>) => {
      const { listId, updates } = action.payload;
      const list = state.lists.find(item => item.id === listId);

      if (list) {
        Object.assign(list, updates);
      }
    },
    removeList: (state, action: PayloadAction<string>) => {
      state.lists = state.lists.filter(
        list => list.id !== action.payload,
      );
    },
    clearLists: state => {
      state.lists = [];
    },
  },
});

export const { setLists, addList, updateList, removeList, clearLists} = listSlice.actions;
export default listSlice.reducer;