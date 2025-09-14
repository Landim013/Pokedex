import { configureStore } from '@reduxjs/toolkit';
import pokedex from './slices/pokedexSlice';
export const store = configureStore({
    reducer: { pokedex },
});
