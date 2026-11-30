import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk('products',async ()=>{
  const resp = await fetch('https://dummyjson.com/products');
    const data = await resp.json();
    return data.products;
})
const initialState= {
    items:[],
    status : undefined,
    error:null
}
const productSlice = createSlice({
    name:'productsSlice',
    initialState,
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.status = 'succeeded',
            state.items = action.payload.products || action.payload;
        })
    }
    
})

export default productSlice.reducer;