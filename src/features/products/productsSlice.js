import {  createSlice } from "@reduxjs/toolkit";

import { storeData } from "../../assets/data/dummyData";



 const ProductSlice = createSlice(
    {
        name: "product",  

        initialState: storeData, 
         reducers: {
             filterProduct: (state, action) => {  
                 state = storeData;
                    return state.filter(p => p.type ===action.payload.filter) 
             }, 
             filterByGender: (state, action) => {
                  return state.filter(p=>p.gender===action.payload.gender)
             },  
             sortByPrice: (state) => {
                 return state.sort((a,b)=>b.price -a.price)
             }, 
             filterbyColor  :  (state, action) => {
                 return state.filter(
                     p =>p.color.find(c=>c===action.payload.color)
                      
                  )
             }, 
             filterBySize: (state, action) => {
                 return state.filter( 
                   p=>p.size.find(s=>s===action.payload.size) 
                )
             }, 
             resetProduct: () => {
                 return storeData
             }
      
             
             
        },
       
        
    }
)  
export const { filterProduct,
    filterByGender,
    sortByPrice,
    filterbyColor,
    filterBySize, 
    resetProduct
} = ProductSlice.actions 
export default  ProductSlice.reducer