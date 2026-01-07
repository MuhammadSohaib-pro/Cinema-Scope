import { Film } from "lucide-react";

const EmptyMovie = () => {
  return (
    <div className="py-5">
      <div className="p-5 d-flex flex-column justify-content-center align-items-center w-100">
        <p className="muted-foreground">
          <Film className="muted-foreground mx-2" size={20} />
          Search for a movie to get started
        </p>
      </div>
    </div>
  );
};

export default EmptyMovie;
