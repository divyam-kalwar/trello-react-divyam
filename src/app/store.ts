import { configureStore } from '@reduxjs/toolkit';

import boardReducer from '../features/boardSlice';
import boardsReducer from '../features/boardsSlice';
import listsReducer from '../features/listsSlice';
import cardsReducer from '../features/cardsSlice';
import checklistsReducer from '../features/checklistsSlice';
import checkItemsReducer from '../features/checkItemsSlice';

export const store = configureStore({
  reducer: {
    boardSlice: boardReducer,
    boardsSlice: boardsReducer,
    listsSlice: listsReducer,
    cardsSlice: cardsReducer,
    checklistsSlice: checklistsReducer,
    checkItemsSlice: checkItemsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;