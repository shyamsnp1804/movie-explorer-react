import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/api";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const getMovie = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
      // console.log(data);
    };
    getMovie();
  }, [id]);

  if (!movie)
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="h-12 w-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Poster */}
          <div className="flex justify-center md:justify-start">
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.Title}
              className="w-64 md:w-80 rounded-xl shadow-2xl"
            />
          </div>

          {/* Info Section */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {movie.Title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-4">
              <span>📅 {movie.Year}</span>
              <span>🎭 {movie.Genre}</span>
              <span>⏱ {movie.Runtime}</span>
            </div>

            {/* Rating Badge */}
            <div className="inline-block bg-yellow-500 text-black px-4 py-1 rounded-full font-semibold mb-6">
              ⭐ {movie.imdbRating} / 10
            </div>
            <a
              href={`https://www.youtube.com/results?search_query=${movie.Title}+official+trailer`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block ml-6 mt-6 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-full font-medium transition"
            >
              ▶ Watch Trailer
            </a>

            {/* Plot */}
            <p className="text-gray-300 leading-relaxed mb-6">{movie.Plot}</p>

            {/* Extra Info */}
            <div className="space-y-2 text-gray-400 text-sm">
              <p>
                <span className="text-white font-medium">Director:</span>{" "}
                {movie.Director}
              </p>
              <p>
                <span className="text-white font-medium">Actors:</span>{" "}
                {movie.Actors}
              </p>
              <p>
                <span className="text-white font-medium">Language:</span>{" "}
                {movie.Language}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
