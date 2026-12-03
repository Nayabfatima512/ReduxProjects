import { createSlice } from "@reduxjs/toolkit"
import { act } from "react";



const initialState = {
    // value : 0
    items:[]
}

const addToCart = createSlice(
    {
    name:'carts',
    initialState,
    reducers:{
        addItem:(state,action)=>{ // firtly we just add state for showing number but i want add card data inside in card icon we add 'Action'  
            // state.value +=1;
            console.log(action);
            state.items.push(action.payload)
        },
        removeItem:(state)=>{
           state.value>0 ? state.value -=1 : null;
        },
        clearCartItem:(state)=>{
            state.value=0;
        }
    }
}
)

export const {addItem,removeItem,clearCartItem} = addToCart.actions;
export default addToCart.reducer