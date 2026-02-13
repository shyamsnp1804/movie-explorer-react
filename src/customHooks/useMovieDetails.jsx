import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails } from "../services/movieApi";

export const useMovieDetails = (id) => {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(id),
    enabled: !!id,
  });
};
