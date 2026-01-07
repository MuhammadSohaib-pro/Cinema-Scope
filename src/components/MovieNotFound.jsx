import { Film } from "lucide-react";

const MovieNotFound = () => {
  return (
    <div className="py-5">
      <div className="p-5 d-flex flex-column justify-content-center align-items-center w-100">
        <Film className="muted-foreground" size={60} />
        <p className="muted-foreground fs-5 fw-semibold mt-4 mb-1">
          No movies found
        </p>
        <p className="muted-foreground">Try a different search term</p>
      </div>
    </div>
  );
};

export default MovieNotFound;
