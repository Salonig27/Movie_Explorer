import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          Movie Explorer
        </Link>

        <div className="d-flex gap-3">
          <Link
            className="nav-link text-white"
            to="/"
          >
            Home
          </Link>

          <Link
            className="nav-link text-white"
            to="/favorites"
          >
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;