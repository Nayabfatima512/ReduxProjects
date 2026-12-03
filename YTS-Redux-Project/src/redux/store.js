import { configureStore } from '@reduxjs/toolkit'
import moviesReducer from './moviesSlice'
import filterReducer from './filterSlice'
import movieDetailReducer from './movieDetailSlice'



const store = configureStore({
    reducer:{
        movies:moviesReducer,
        filters:filterReducer,
        movieDetail:movieDetailReducer
    }
})
export default store;