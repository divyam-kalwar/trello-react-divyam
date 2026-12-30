import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Card } from '../types/card';

interface CardsState {
  cardsByList: Record<string, Card[]>;
}

const initialState: CardsState = { cardsByList: {} };

const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    setCards: (state, action: PayloadAction<{ listId: string; cards: Card[] }>) => {
      const { listId, cards} = action.payload;
      state.cardsByList[listId] = cards;
    },
    addCard: (state, action: PayloadAction<{ listId: string; card: Card }>) => {
      const { listId, card } = action.payload;
           
      if (!state.cardsByList[listId]) {
        state.cardsByList[listId] = [];
      }

      state.cardsByList[listId].push(card);
    },
    updateCard: (state, action: PayloadAction<{ cardId: string; updates: Partial<Card> }>) => {
      const { cardId, updates } = action.payload;

      Object.values(state.cardsByList).forEach(cards => {
        const card = cards.find(item => item.id === cardId);
        if (card) Object.assign(card, updates);
      });
    },
    removeCard: (state, action: PayloadAction<string>) => {
      const cardId = action.payload;

      Object.keys(state.cardsByList).forEach(listId => {
        state.cardsByList[listId] = (state.cardsByList[listId] || []).filter(
          card => card.id !== cardId,
        );
      });
    },
    clearCardsForList: (state, action: PayloadAction<string>) => {
      delete state.cardsByList[action.payload];
    },
    clearCards: state => {
      state.cardsByList = {};
    },
  },
});

export const { setCards, addCard, updateCard, removeCard, clearCardsForList, clearCards } = cardsSlice.actions;
export default cardsSlice.reducer;
