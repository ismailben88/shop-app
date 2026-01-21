import { configureStore } from "@reduxjs/toolkit";
import ProductSlice from "../features/products/productsSlice";
import CartSlice from "../features/cart/cartSlice" 
import FavoriteSlice from "../features/Favorite/FavoriteSlice"

export const store = configureStore({ 
    reducer: {
        products: ProductSlice, 
        cart: CartSlice,
        favorite: FavoriteSlice, 
    }
});