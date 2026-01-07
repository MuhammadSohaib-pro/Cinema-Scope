import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="full-height-width d-flex flex-column justify-content-center align-items-center">
      <h2 className="text-foreground pb-5">404</h2>
      <p className="muted-foreground">Oops! Page not found</p>
      <Link to="/" className="primary-text">
        Return to Home
      </Link>
    </div>
  );
};

export default NotFound;
