import { createSlice } from '@reduxjs/toolkit';

const checkItemsSlice = createSlice({
    name: 'checkItems',
    initialState: {
        itemsByChecklist: {}
    },
    reducers: {
        setItems: (state, action) => {
            const { checklistId, items } = action.payload;
            state.itemsByChecklist[checklistId] = items;
        },
        addItem: (state, action) => {
            const { checklistId, item } = action.payload;

            if (!state.itemsByChecklist[checklistId]) {
                state.itemsByChecklist[checklistId] = [];
            }

            state.itemsByChecklist[checklistId].push(item);
        },
        removeItem: (state, action) => {
            const { checklistId, itemId } = action.payload;
            state.itemsByChecklist[checklistId] = (
                state.itemsByChecklist[checklistId] || []
            ).filter(item => item.id !== itemId);
        },
        updateItem: (state, action) => {
            const {
                checklistId,
                itemId,
                state: itemState,
                expectedState
            } = action.payload;
            const item = (state.itemsByChecklist[checklistId] || []).find(
                entry => entry.id === itemId
            );

            if (item && (expectedState === undefined || item.state === expectedState)) {
                item.state = itemState;
            }
        },
        clearItemsForChecklist: (state, action) => {
            delete state.itemsByChecklist[action.payload];
        },
        clearItems: state => {
            state.itemsByChecklist = {};
        }
    }
});

export const { setItems, addItem, removeItem, updateItem, clearItemsForChecklist, clearItems } = checkItemsSlice.actions;
export default checkItemsSlice.reducer;
