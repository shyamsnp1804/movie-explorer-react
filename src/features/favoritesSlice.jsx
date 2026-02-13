import { createSlice } from "@reduxjs/toolkit";

// Load from localStorage
const loadFavorites = () => {
  try {
    const data = localStorage.getItem("favorites");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

const saveFavorites = (state) => {
  try {
    localStorage.setItem("favorites", JSON.stringify(state));
  } catch (error) {
    console.log("Error saving favorites");
  }
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: loadFavorites(),
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.find(
        (movie) => movie.imdbID === action.payload.imdbID
      );
      if (!exists) {
        state.push(action.payload);
        saveFavorites(state);
      }
    },

    removeFavorite: (state, action) => {
      const updated = state.filter(
        (movie) => movie.imdbID !== action.payload
      );
      saveFavorites(updated);
      return updated;
    },

    clearFavorites: () => {
      localStorage.removeItem("favorites");
      return [];
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites } =
  favoritesSlice.actions;

export default favoritesSlice.reducer;
