
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Detail_Movie_URL, Similar_Movie_URL } from "../util/config";


export const getMovieDetail = createAsyncThunk(
    "movieDetail/getMovieDetail",
    async (movieId, { rejectWithValue }) => {
        try {
            // Fetch movie details
            const detailResponse = await fetch(
                `${Detail_Movie_URL}?movie_id=${movieId}`
            );

            if (!detailResponse.ok) {
                throw new Error("Failed to fetch movie details");
            }

            const detailResult = await detailResponse.json();

            // Fetch similar movies
            const suggestionResponse = await fetch(
                `${Similar_Movie_URL}?movie_id=${movieId}`
            );

            if (!suggestionResponse.ok) {
                throw new Error("Failed to fetch suggestions");
            }

            const suggestionResult = await suggestionResponse.json();

            return {
                movie: detailResult.data.movie,
                suggestions: suggestionResult.data.movies || []
            };

        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const initialState = {
    movie: null,
    suggestions: [],
    loading: false,
    error: null
};

const movieDetailSlice = createSlice({
    name: "movieDetail",
    initialState,
    reducers: {
        clearMovieDetail: (state) => {
            state.movie = null;
            state.suggestions = [];
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getMovieDetail.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getMovieDetail.fulfilled, (state, action) => {
                state.loading = false;
                state.movie = action.payload.movie;
                state.suggestions = action.payload.suggestions;
            })

            .addCase(getMovieDetail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            });
    }
});

export const { clearMovieDetail } = movieDetailSlice.actions;

export default movieDetailSlice.reducer;
