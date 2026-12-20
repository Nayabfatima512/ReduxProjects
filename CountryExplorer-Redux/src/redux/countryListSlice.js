import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import BASE_URL, { API, DETAIL_FIELDS } from '../util/config'


export const getCountries = createAsyncThunk('Countries', async ({limit,offset}) => {
    console.log(`${BASE_URL}&limit=${limit}&offset=${offset}`);
    
    const req = await fetch(`${BASE_URL}&limit=${limit}&offset=${offset}`);
    const data = await req.json();    
    return data
})

export const searchCountry = createAsyncThunk(
  "countries/search",
  async (name, { rejectWithValue }) => {
    const res = await fetch(`${API}/name/${encodeURIComponent(name)}`);
    if (!res.ok) return rejectWithValue("Country not found");

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      return rejectWithValue("Country not found");
    }

    const search = name.trim().toLowerCase();

    // 1. bilkul same naam
    const exact = data.find((c) => c.name.toLowerCase() === search);
    if (exact) return exact;

    // 2. jis ka naam is text se shuru ho
    const startsWith = data.find((c) => c.name.toLowerCase().startsWith(search));
    if (startsWith) return startsWith;

    // 3. warna pehli
    return data[0];
  }
);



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
      .addCase(searchCountry.fulfilled,(state,action)=>{
        state.searching = false;
        state.selectedCountry = action.payload;
      })
      .addCase(searchCountry.rejected,(state,action)=>{
        state.searching = false;
        state.searchError = action.payload || "country not found";
      })

    }
});


export const {setCountry} = countriesSlice.actions;
export default countriesSlice.reducer;