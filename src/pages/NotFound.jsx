import "./notFound.css";
import { Link } from "react-router";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Sorry, the page you are looking for does not exist.</p>

      <Link to="/" className="home-link">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
