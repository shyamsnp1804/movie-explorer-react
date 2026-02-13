import { useQuery } from "@tanstack/react-query";
import { fetchMovies } from "../services/api";

export const useMovies = (query) => {
  return useQuery({
    queryKey: ["movies", query],
    queryFn: () => fetchMovies(query),
    enabled: !!query, // only fetch if query exists
  });
};
