import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CheckItem } from '../types/checkItem';

interface CheckItemsState {
  itemsByChecklist: Record<string, CheckItem[]>;
}

interface UpdateItemPayload {
  checklistId: string;
  itemId: string;
  state: CheckItem['state'];
  expectedState?: CheckItem['state'];
}

const initialState: CheckItemsState = { itemsByChecklist: {} };

const checkItemsSlice = createSlice({
  name: 'checkItems',
  initialState,
  reducers: {
    setItems: (state, action: PayloadAction<{ checklistId: string; items: CheckItem[] }>) => {
      const { checklistId, items } = action.payload;
      state.itemsByChecklist[checklistId] = items;
    },
    addItem: (state, action: PayloadAction<{ checklistId: string; item: CheckItem }>) => {
      const { checklistId, item } = action.payload;

      if (!state.itemsByChecklist[checklistId]) {
        state.itemsByChecklist[checklistId] = [];
      }

      state.itemsByChecklist[checklistId].push(item);
    },
    removeItem: (state, action: PayloadAction<{ checklistId: string; itemId: string }>) => {
      const { checklistId, itemId } = action.payload;
      state.itemsByChecklist[checklistId] = (
        state.itemsByChecklist[checklistId] || []
      ).filter(item => item.id !== itemId);
    },
    updateItem: (state, action: PayloadAction<UpdateItemPayload>) => {
      const {
        checklistId,
        itemId,
        state: itemState,
        expectedState,
      } = action.payload;
      const item = (state.itemsByChecklist[checklistId] || []).find(
        entry => entry.id === itemId,
      );

      if (item && (expectedState === undefined || item.state === expectedState)) {
        item.state = itemState;
      }
    },
    clearItemsForChecklist: (state, action: PayloadAction<string>) => {
      delete state.itemsByChecklist[action.payload];
    },
    clearItems: state => {
      state.itemsByChecklist = {};
    },
  },
});

export const { setItems, addItem, removeItem, updateItem, clearItemsForChecklist, clearItems } = checkItemsSlice.actions;
export default checkItemsSlice.reducer;
