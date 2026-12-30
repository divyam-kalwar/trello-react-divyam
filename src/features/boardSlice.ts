import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Board } from '../types/board';

interface BoardState {
  board: Board | null;
}

const initialState: BoardState = {
  board: null,
};

const boardSlice = createSlice({
  name:'board',
  initialState,
  reducers:{
    setBoard: (state, action: PayloadAction<Board>) => {
      state.board = action.payload;
    },
    clearBoard: (state) => {
      state.board = null;
    },
  },
});

export const { setBoard, clearBoard } = boardSlice.actions;
export default boardSlice.reducer;