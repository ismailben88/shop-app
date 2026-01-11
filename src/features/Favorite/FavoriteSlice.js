import { createSlice } from "@reduxjs/toolkit";
const intialState = []; 
const FavoriteSlice = createSlice(
    {
        name: "FavoriteProduct",
        initialState: intialState, 
        reducers: {
            addFavorite: (state, action) => {
                if (!state.find(product => product.id === action.payload.favoriteProduct.id)) {
                    state.push(action.payload.favoriteProduct); 
                } 
            }, 
            deleteToFavorite: (state, action) => { 
               return state.filter(product=>product.id!=action.payload.id)
            },
            resetFavorite: () => {
                return intialState 
            }
        }
    }
) 
export const { addFavorite,
    deleteToFavorite,
    resetFavorite } = FavoriteSlice.actions; 
export default FavoriteSlice.reducer; 