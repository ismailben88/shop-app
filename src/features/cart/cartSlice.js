import { createSlice } from "@reduxjs/toolkit";
const intialState = [];
const CartSlice = createSlice({
  name: "cart",
  initialState: intialState,
  reducers: {
      addProduct: (state, action) => { 
          if (!state.find(product => product.id == action.payload.ProductInfo.id)) {
              state.push(action.payload.ProductInfo);
            }
    },
    deleteProduct: (state, action) => {
      state.slice(action.payload.id, 1);
    },
    resetCart: () => {
      return intialState;
    },
  },
});
export const { addProduct, deleteProduct, resetCart } = CartSlice.actions;
export default CartSlice.reducer;
