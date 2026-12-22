import { createSlice } from '@reduxjs/toolkit';

const boardSlice = createSlice({
    name:'board',
    initialState: {
        board: null
    },
    reducers:{
        setBoard: (state, action) => {
            state.board = action.payload;
        },
        clearBoard: (state) => {
            state.board = null;
        }
    }
});

export const { setBoard, clearBoard } = boardSlice.actions;
export default boardSlice.reducer;