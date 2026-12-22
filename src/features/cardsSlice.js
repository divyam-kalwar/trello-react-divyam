import { createSlice } from "@reduxjs/toolkit";

const cardsSlice = createSlice({
    name: 'cards',
    initialState: {
        cardsByList: {}
    },
    reducers: {
        setCards: (state, action) => {
            const { listId, cards} = action.payload;
            state.cardsByList[listId] = cards;
        },
        addCard: (state, action) => {
           const { listId, card } = action.payload;
           
           if (!state.cardsByList[listId]) {
                state.cardsByList[listId] = [];
           }

           state.cardsByList[listId].push(card);
        },
        updateCard: (state, action) => {
            const { cardId, updates } = action.payload;

            Object.values(state.cardsByList).forEach(cards => {
                const card = cards.find(item => item.id === cardId);
                if(card) Object.assign(card, updates);
            })
        },
        removeCard: (state, action) => {
            const cardId = action.payload;

            Object.keys(state.cardsByList).forEach(listId => {
                state.cardsByList[listId] = state.cardsByList[listId].filter(
                    card => card.id !== cardId
                );
            });
        },
        clearCardsForList: (state, action) => {
            delete state.cardsByList[action.payload];
        },
        clearCards: state => {
            state.cardsByList = {};
        }
    }
});

export const { setCards, addCard, updateCard, removeCard, clearCardsForList, clearCards } = cardsSlice.actions;
export default cardsSlice.reducer;
