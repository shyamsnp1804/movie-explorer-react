import { useSelector, useDispatch } from "react-redux";

import MovieCard from "../components/MovieCard";
import { clearFavorites } from "../features/favoritesSlice";

const Favorites = () => {
  const favorites = useSelector((state) => state.favorites);
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 sm:mb-0">
            ❤️ My Favorites
          </h1>

          {favorites.length > 0 && (
            <button
              onClick={() => dispatch(clearFavorites())}
              className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full text-sm transition"
            >
              Clear All
            </button>
          )}
        </div>

        {/* If No Favorites */}
        {favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 text-center">
            <div className="text-6xl mb-4">🎬</div>
            <p className="text-lg">No favorite movies yet.</p>
            <p className="text-sm mt-2">Start adding some movies you love ❤️</p>
          </div>
        ) : (
          /* Favorites Grid */
          <div
            className="grid gap-6 
                          grid-cols-1 
                          sm:grid-cols-2 
                          md:grid-cols-3 
                          lg:grid-cols-4 
                          xl:grid-cols-5"
          >
            {favorites.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
