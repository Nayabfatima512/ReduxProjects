import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    query: '',
    genre: 'all',
    quality: 'all',
    orderBy: 'date_added-desc',
    rating: 'all',
    page: 1
}

const filterSlice = createSlice({
    name: 'filters',
    initialState,
    reducers:{
        setQuery:(state,action)=>{
            state.query = action.payload;
            state.page = 1;
        }, 
        setGenre:(state,action)=>{
            state.genre = action.payload;
            state.page = 1;
        },
        setQuality:(state,action)=>{
            state.quality = action.payload;
            state.page = 1 ;
        },
         setOrderBy:(state,action)=>{
            state.orderBy = action.payload;
            state.page = 1 ;
        },
         setRating:(state,action)=>{
            state.rating = action.payload;
            state.page = 1 ;
        },
        setPage:(state,action)=>{
            state.page = action.payload;
        },
        resetFilters:()=>initialState
    }
})

export const {setQuery,setGenre,setQuality,setRating,setOrderBy,setPage, resetFilters} = filterSlice.actions;
export default filterSlice.reducer;