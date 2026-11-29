import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
    name: 'gpt',
    initialState: {
        showGptSearch: false,
        movieNames: null,
        movieResults: null,
        showOverview:null
    },
    reducers: {
        toggleGptSearchView: (state) => {
            state.showGptSearch = !state.showGptSearch
        },
        addGeminiMovieResult: (state, action) => {
            const { movieNames, movieResults,showOverview } = action.payload;
            state.movieNames = movieNames;
            state.movieResults = movieResults;
            state.showOverview=showOverview
        }
    }

})

export const { toggleGptSearchView, addGeminiMovieResult } = gptSlice.actions;

export default gptSlice.reducer;