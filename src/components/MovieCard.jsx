import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../features/favoritesSlice";

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);

  const isFavorite = favorites.some(
    (fav) => fav.imdbID === movie.imdbID
  );

  const handleFavorite = (e) => {
    e.preventDefault();
    if (isFavorite) {
      dispatch(removeFavorite(movie.imdbID));
    } else {
      dispatch(addFavorite(movie));
    }
  };

  return (
    <div className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-red-500/30 transition duration-500">

      {/* Poster */}
      <Link to={`/movie/${movie.imdbID}`}>
        <div className="relative">
          <img
            src={
              movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={movie.Title}
            className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition"></div>

          {/* Year Badge */}
          <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium">
            {movie.Year}
          </div>

          {/* Title (Hover Reveal Effect) */}
          <div className="absolute bottom-10 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition duration-500">
            <h2 className="text-lg font-semibold text-white truncate">
              {movie.Title}
            </h2>
          </div>
        </div>
      </Link>

      {/* Favorite Button */}
      <button
        onClick={handleFavorite}
        className="absolute top-3 right-3 bg-black/50 backdrop-blur-md p-2 rounded-full hover:scale-110 transition"
      >
        <span className="text-lg">
          {isFavorite ? "❤️" : "🤍"}
        </span>
      </button>
    </div>
  );
};

export default MovieCard;
