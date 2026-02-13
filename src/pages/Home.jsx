import { useMovies } from "../customHooks/useMovies";
import { useState } from "react";
import MovieCard from "../components/MovieCard";

const Home = () => {
  const [query, setQuery] = useState("Avengers");
  const { data, isLoading } = useMovies(query);

  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            🎬 Movie Explorer
          </h1>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Search and explore your favorite movies
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <div className="w-full max-w-xl relative">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies..."
              className="w-full px-5 py-3 rounded-full bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            />
            <span className="absolute right-5 top-3 text-gray-400">🔍</span>
          </div>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="h-12 w-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <>
            {/* Results Title */}
            {data?.Search?.length > 0 && (
              <h2 className="text-xl sm:text-2xl font-semibold mb-6">
                Results for "{query}"
              </h2>
            )}

            {/* Responsive Grid */}
            <div className="grid grid-cols-1 
                            sm:grid-cols-2 
                            md:grid-cols-3 
                            lg:grid-cols-4 
                            xl:grid-cols-5 
                            gap-6">
              {data?.Search?.map((movie) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>

            {/* Empty State */}
            {data?.Search?.length === 0 && (
              <p className="text-center text-gray-400 mt-20">
                No movies found 😔
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
