import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import MovieCard from "../components/MovieCard";
import EmptyMovie from "../components/EmptyMovie";
import MovieNotFound from "../components/MovieNotFound";
import { useState } from "react";
import { Loader } from "lucide-react";
import { searchMovies } from "../lib/api";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const data = await searchMovies(query);
      setMovies(data.Search || []);
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />
      <div className="container">
        <HeroSection onSearch={handleSearch} loading={loading} />
        {loading ? (
          <div className="d-flex justify-content-center align-items-center py-5 w-100">
            <Loader className="spinning-icon primary-text" size={40} />
          </div>
        ) : movies.length > 0 ? (
          <div className="my-5">
            <h3 className="text-foreground">
              Search Results{" "}
              <span className="primary-text">({movies.length})</span>
            </h3>
            <div className="row m-0 g-4 row-cols-2 row-cols-md-3 row-cols-lg-4 row-cols-xl-5 ">
              {movies.map((movie, index) => {
                return (
                  <div className="col">
                    <MovieCard key={index} movie={movie} />
                  </div>
                );
              })}
            </div>
          </div>
        ) : hasSearched ? (
          <MovieNotFound />
        ) : (
          <EmptyMovie />
        )}
      </div>
    </>
  );
};

export default Home;
