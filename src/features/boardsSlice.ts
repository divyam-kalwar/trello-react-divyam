import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Board } from '../types/board';

interface BoardsState {
  boards: Board[];
}

const initialState: BoardsState = { boards: [] };

const boardsSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    setBoards: (state, action: PayloadAction<Board[]>) => {
      state.boards = action.payload;
    },
    addBoard: (state, action: PayloadAction<Board>) => {
      state.boards.push(action.payload);
    },
    removeBoard: (state, action: PayloadAction<string>) => {
      state.boards = state.boards.filter(
        board => board.id !== action.payload,
      );
    },
    updateBoard: (state, action: PayloadAction<{ boardId: string; updates: Partial<Board> }>) => {
      const { boardId, updates } = action.payload;
      const board = state.boards.find(item => item.id === boardId);

      if (board) {
        Object.assign(board, updates);
      }
    },
  },
});

export const { setBoards, addBoard, removeBoard, updateBoard } = boardsSlice.actions;
export default boardsSlice.reducer;