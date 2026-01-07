import { useState } from "react";
import { Search } from "lucide-react";

const HeroSection = ({ onSearch, loading }) => {
  const [query, setQuery] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSearch(query.trim());
    setQuery("");
  };
  return (
    <>
      <div className="d-flex flex-column justify-content-center align-items-center w-100">
        <div className="hero-section p-5 text-center">
          <h1 className="text-foreground pt-5 display-5 fw-bold">
            Discover Your Next
            <span className="gradient-text"> Favorite Film</span>
          </h1>
          <p className="text-foreground fs-5 my-4">
            Explore thousands of movies, from timeless classics to the latest
            releases.
          </p>
        </div>
      </div>
      <div className="row">
        <form
          onSubmit={handleFormSubmit}
          className="hero-section-form col-12 col-lg-8 offset-lg-2  d-flex justify-content-center align-items-center gap-2 gap-lg-3 position-relative"
        >
          <input
            type="text"
            className="form-control search-input form-control-lg rounded-4"
            placeholder="Search for movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="btn btn-lg search-btn fw-bold p-3 px-3  px-lg-5 rounded-4"
          >
            {loading ? "Searching..." : "Search"}
          </button>
          <Search className="text-foreground search-icon" size={25} />
        </form>
      </div>
    </>
  );
};

export default HeroSection;
