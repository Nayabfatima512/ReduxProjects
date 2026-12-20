import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import BASE_URL, { API, DETAIL_FIELDS } from '../util/config'


export const getCountries = createAsyncThunk('Countries', async ({limit,offset}) => {
    console.log(`${BASE_URL}&limit=${limit}&offset=${offset}`);
    
    const req = await fetch(`${BASE_URL}&limit=${limit}&offset=${offset}`);
    const data = await req.json();    
    return data
})

export const searchCountry = createAsyncThunk("Search",async (name,{rejectWithValue})=>{
    const res = await fetch(`${API}/name/${encodeURIComponent(name)}?fields = ${DETAIL_FIELDS}`);
    if(!res.ok) return rejectWithValue("Country not found")
        const data = await res.json();
    const country = Array.isArray(data) ? data[0]: data;
    if(!country ) return rejectWithValue("Country not found")
        return country;
})



const initialState= {
    list:[],
    loading:false,
    error:null,
   selectedCountry:null,
   searching : false,
   searchError : null,

}

const countriesSlice = createSlice({
    name:'Countries',
    initialState,
     reducers: {
   setCountry:(state,action)=>{
    state.selectedCountry = action.payload;
   },
  },
    extraReducers:(builder)=>{
        builder
        .addCase(getCountries.pending,(state)=>{
            state.loading =true;
            state.error= null;
        })
         .addCase(getCountries.fulfilled,(state,action)=>{
            state.loading =false;
            state.list = action.payload;
        })
        .addCase(getCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(searchCountry.pending,(state)=>{
        state.searching = true;
        state.searchError = null;
      })
      .addCase(searchCountry.fulfilled,(state)=>{
        state.searching = false;
        state.searchError = null;
      })
      .addCase(searchCountry.rejected,(state)=>{
        state.searching = false;
        state.searchError = action.payload || "country not found";
      })

    }
});


export const {setCountry} = countriesSlice.actions;
export default countriesSlice.reducer;