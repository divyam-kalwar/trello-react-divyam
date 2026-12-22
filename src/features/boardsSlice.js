import { createSlice } from "@reduxjs/toolkit";

const boardsSlice = createSlice({
    name: 'boards',
    initialState: {
        boards: []
    },
    reducers: {
        setBoards: (state, action) => {
            state.boards = action.payload;
        },
        addBoard: (state, action) => {
            state.boards.push(action.payload);
        },
        removeBoard: (state, action) => {
            state.boards = state.boards.filter(
                board => board.id !== action.payload
            );
        },
        updateBoard: (state, action) => {
            const { boardId, updates } = action.payload;
            const board = state.boards.find(item => item.id === boardId);

            if (board) {
                Object.assign(board, updates);
            }
        }
    }
});

export const { setBoards, addBoard, removeBoard, updateBoard } = boardsSlice.actions;
export default boardsSlice.reducer;