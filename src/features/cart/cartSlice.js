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
       return state.filter((product) => product.id != action.payload.id);
    },
    resetCart: () => {
      return intialState;
    },
    incQuantity: (state,action) => {
      state.find(pr => pr.id == action.payload.id).quantity++;
    },
    dincQuantity: (state, action) => { 
      const pr =  state.find(pr => pr.id == action.payload.id)
    pr.quantity--;
      if (pr.quantity < 1) state.quantity = 1;
    },
  }, 
});
export const { addProduct, deleteProduct, resetCart,incQuantity ,dincQuantity } = CartSlice.actions;
export default CartSlice.reducer;
