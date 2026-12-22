import { createSlice } from '@reduxjs/toolkit';

const listSlice = createSlice({
    name: 'lists',
    initialState: {
        lists: []
    },
    reducers: {
        setLists: (state, action) => {
            state.lists = action.payload;
        },
        addList: (state, action) => {
            state.lists.push(action.payload);
        },
        updateList: (state, action) => {
            const { listId, updates } = action.payload;
            const list = state.lists.find(item => item.id === listId);

            if(list) {
                Object.assign(list, updates);
            }
        },
        removeList: (state, action) => {
            state.lists = state.lists.filter(
                list => list.id !== action.payload
            );
        },
        clearLists: state => {
            state.lists = [];
        }
    }
});

export const { setLists, addList, updateList, removeList, clearLists} = listSlice.actions;
export default listSlice.reducer;