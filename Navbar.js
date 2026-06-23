import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="container">
      <nav className="navbar">

        <h1 className="logo">
          Awaaz ID
        </h1>

        <div className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/identity">
            Identity
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/matching">
            Matching
          </Link>

        </div>

      </nav>
    </div>
  );
}

export default Navbar;