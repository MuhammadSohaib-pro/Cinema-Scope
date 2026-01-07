import React, { useEffect, useState } from "react";
import { Calendar, Clock3, ArrowLeft, Star, Award, Loader } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchMovieDetails } from "../lib/api";

const MovieDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const data = await fetchMovieDetails(id);
        if (data.Response === "False") {
          setError(`Failed to Fetch Movie Details : ${data.Error}`);
          setLoading(false);
        } else {
          setMovie(data);
          setLoading(false);
        }
      } catch (err) {
        setError(`Failed to Fetch Movie Details : ${err.message}`);
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="full-height-width py-3 d-flex justify-content-center align-items-center">
        <Loader className="spinning-icon primary-text" size={40} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="full-height-width py-3 d-flex flex-column justify-content-center align-items-center">
        <p className="text-danger">{error}</p>
        <button
          className="btn btn-light d-flex justify-content-center align-items-center border-0"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={16} className="me-2" />
          Back to Search
        </button>
      </div>
    );
  }

  return (
    <div className="container pt-5">
      <button
        className="btn btn-outline-light d-flex justify-content-center align-items-center border-0"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={16} className="me-2" />
        Back to Search
      </button>
      <div className="row my-3 g-5">
        <div className="col-12 col-md-6 col-lg-3 image-column">
          <div className="card border-0 detail-card-image rounded-4">
            <img
              src={movie.Poster}
              className="card-img-top img-fluid rounded-4"
              alt="..."
              style={{
                height: "500px",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </div>
        </div>
        <div className="col-12 col-md-6 col-lg-9 content-column">
          <h1 className="text-foreground">{movie.Title}</h1>
          <div className="d-flex justify-content-start align-items-center mt-2 gap-2">
            <Calendar className="muted-foreground" size={15} />
            <p className="muted-foreground m-0">{movie.Year}</p>
            <Clock3 className="muted-foreground" size={15} />
            <p className="muted-foreground m-0">{movie.Runtime}</p>
            <div className="d-flex justify-content-center align-items-center rounded input-background px-2">
              <p className="muted-foreground m-0">{movie.Rated}</p>
            </div>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-2 mt-3">
            <div className="d-flex justify-content-center align-items-center gap-2 rounded px-4 py-2 gradient-gold">
              <Star className="text-black" size={20} />
              <p className="text-black fs-5 fw-bold m-0">{movie.imdbRating}</p>
            </div>
            <p className="muted-foreground fs-6 fw-semibold m-0">
              {movie.imdbVotes} votes
            </p>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-2 my-3">
            {movie.Genre &&
              movie.Genre.split(", ").map((genre, index) => (
                <p
                  key={index}
                  className="px-3 py-2 input-background muted-foreground rounded-5"
                >
                  {genre.trim()}
                </p>
              ))}
          </div>
          <h4 className="text-foreground">Plot</h4>
          <p className="muted-foreground m-0">{movie.Plot}</p>
          <div className="d-flex flex-wrap flex-lg-nowrap justify-content-between align-items-center gap-3 my-3">
            <div className="input-background rounded-3 detail-tile p-3 w-100">
              <h6 className="muted-foreground">Director</h6>
              <p className="text-foreground m-0">{movie.Director}</p>
            </div>
            <div className="input-background rounded-3 detail-tile p-3 w-100">
              <h6 className="muted-foreground">Cast</h6>
              <p className="text-foreground m-0">{movie.Actors}</p>
            </div>
          </div>
          <div className="d-flex justify-content-between align-items-center gap-3">
            <p className="muted-foreground m-0">
              <span className="text-foreground">Language: </span>
              {movie.Language}
            </p>
            <p className="muted-foreground m-0">
              <span className="text-foreground">Country: </span>
              {movie.Country}
            </p>
            <p className="muted-foreground m-0">
              <span className="text-foreground">Box Office: </span>
              {movie.BoxOffice}
            </p>
          </div>
          <div className="award-tile input-background rounded-3 my-3 p-3 w-100">
            <div className="d-flex align-items-center gap-2">
              <Award className="primary-text" size={15} />
              <h6 className="primary-text m-0">Awards</h6>
            </div>
            <p className="text-foreground mt-2 mb-0">{movie.Awards}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
