import { configureStore } from "@reduxjs/toolkit";
import countryReducer from './countryListSlice'
const  store = configureStore({
    reducer:{
        Countries:countryReducer,
    }
})

export default store;