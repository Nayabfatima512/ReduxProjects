import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Movies_List_Data } from "../util/config";


let url = Movies_List_Data;
export const getMovies = createAsyncThunk('Movies',async (filters = {})=>{
    const { query = '', genre = 'all', quality = 'all', orderBy = 'date_added-desc',rating ='0', page = 1 } = filters;


  const [sortField, direction = 'desc'] = orderBy.split('-');

    const params = new URLSearchParams();
    params.append('limit', 20);
    params.append('page', page);
    params.append('sort_by', sortField);
    params.append('order_by', direction);

    
if(query)params.append('query_term',query);
if(genre !== 'all') params.append('genre', genre);
if(quality !== 'all') params.append('quality', quality);
 if (rating !== 'all' && Number(rating) > 0) {
    params.append('minimum_rating', rating);
            }

console.log(`${url}?${params}`)

    const req = await fetch(`${url}?${params}`);
    console.log("Status:", req.status);
    const result = await req.json();
    return result.data
})

const initialState = {
    items :[],
    loading:false,
    error:null,
    totalPage : 1
}
const moviesSlice = createSlice({
    name:'movies',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(getMovies.pending,(state)=>{
            state.loading = true,
            state.error = null
        })
        .addCase(getMovies.fulfilled , (state,action)=>{
            state.loading = false,
            state.items = action.payload.movies || [];
            state.totalPage = action.payload.movie_count ? Math.ceil(action.payload.movie_count/20) : 1;
        })
        .addCase(getMovies.rejected , (state,action)=>{
            state.loading = false
            state.error = action.error.message
        })
    }


})
export default moviesSlice.reducer;