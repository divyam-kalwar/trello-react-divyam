import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CheckList } from '../types/checklist';

interface ChecklistsState {
  checklistsByCard: Record<string, CheckList[]>;
}

const initialState: ChecklistsState = { checklistsByCard: {} };

const checklistsSlice = createSlice({
  name: 'checklists',
  initialState,
  reducers: {
    setChecklists: (state, action: PayloadAction<{ cardId: string; checklists: CheckList[] }>) => {
      const { cardId, checklists } = action.payload;
      state.checklistsByCard[cardId] = checklists;
    },
    addChecklist: (state, action: PayloadAction<{ cardId: string; checklist: CheckList }>) => {
      const { cardId, checklist } = action.payload;

      if (!state.checklistsByCard[cardId]) {
        state.checklistsByCard[cardId] = [];
      }

      state.checklistsByCard[cardId].push(checklist);
    },
    removeChecklist: (state, action: PayloadAction<{ cardId: string; checklistId: string }>) => {
      const { cardId, checklistId } = action.payload;
      state.checklistsByCard[cardId] = (
        state.checklistsByCard[cardId] || []
      ).filter(checklist => checklist.id !== checklistId);
    },
    clearChecklistsForCard: (state, action: PayloadAction<string>) => {
      delete state.checklistsByCard[action.payload];
    },
    clearChecklists: state => {
      state.checklistsByCard = {};
    },
  },
});

export const { setChecklists, addChecklist, removeChecklist, clearChecklistsForCard, clearChecklists } = checklistsSlice.actions;
export default checklistsSlice.reducer;
