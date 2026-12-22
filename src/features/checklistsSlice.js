import { createSlice } from '@reduxjs/toolkit';

const checklistsSlice = createSlice({
    name: 'checklists',
    initialState: {
        checklistsByCard: {}
    },
    reducers: {
        setChecklists: (state, action) => {
            const { cardId, checklists } = action.payload;
            state.checklistsByCard[cardId] = checklists;
        },
        addChecklist: (state, action) => {
            const { cardId, checklist } = action.payload;

            if (!state.checklistsByCard[cardId]) {
                state.checklistsByCard[cardId] = [];
            }

            state.checklistsByCard[cardId].push(checklist);
        },
        removeChecklist: (state, action) => {
            const { cardId, checklistId } = action.payload;
            state.checklistsByCard[cardId] = (
                state.checklistsByCard[cardId] || []
            ).filter(checklist => checklist.id !== checklistId);
        },
        clearChecklistsForCard: (state, action) => {
            delete state.checklistsByCard[action.payload];
        },
        clearChecklists: state => {
            state.checklistsByCard = {};
        }
    }
});

export const { setChecklists, addChecklist, removeChecklist, clearChecklistsForCard, clearChecklists } = checklistsSlice.actions;
export default checklistsSlice.reducer;
