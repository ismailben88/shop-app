import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProductsAPI } from "../../api/ProductApi";

export const fetchProduct = createAsyncThunk(
    "product/fetchProduct" ,
   async () => {
        const repnece = await fetchProductsAPI(); 
        return repnece; 
    } 
) 
const instialstate = {
    isloding: true, 
    products: [], 
    error : null , 
}
 const ProductSlice = createSlice(
    {
        name: "product",  

        initialState: instialstate, 
        reducers: {},
        extraReducers: (builder) => {
            
            builder.addCase(fetchProduct.pending, (state) => {
                state.isloding = true; 
            }).addCase(fetchProduct.fulfilled, (state, action) => {
                state.isloding = false; 
                state.products = action.payload; 
            }) 
                .addCase(fetchProduct.rejected, (state, action) => {
                    state.isloding = false; 
                    state.error = action.error.message; 
            })
        }
        
    }
) 
export default  ProductSlice.reducer