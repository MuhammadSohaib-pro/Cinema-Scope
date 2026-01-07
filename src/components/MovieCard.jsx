import React from "react";
import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  return (
    <div className="card-section">
      <div className="card movie-card background-card rounded-4">
        <div className="card-image d-flex justify-content-center position-relative">
          <img
            src={movie.Poster}
            className="card-img-top img-fluid rounded-top-4 "
            alt={movie.Title}
            style={{
              height: "350px",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          <button
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
            className="btn detail-btn px-4 py-2 fw-bold"
          >
            View Details
          </button>
        </div>
        <div className="card-body rounded-bottom-4">
          <h5 className="card-title text-white line-clamp-2">{movie.Title}</h5>
          <div className="d-flex justify-content-start align-items-center gap-2">
            <Calendar className="muted-foreground" size={15} />
            <p className="muted-foreground m-0">{movie.Year}</p>
            <span className="primary-text">•</span>
            <p className="muted-foreground m-0">{movie.Type}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
