import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar({ bagCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="bg-dark text-white py-2 px-3 small">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center text-center">
          <span>CYBER WEEK | EXTRA 25% OFF EVERYTHING | CODE: <strong>CYBER25</strong></span>
          <span className="mt-1 mt-md-0">UP TO 70% OFF EVERYTHING | THE CYBER WEEK EVENT</span>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-3 letter-spacing-2" to="/">
            SHOEAHOLICS
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}>
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-uppercase fw-semibold small">
              <li className="nav-item">
                <NavLink className="nav-link px-3" to="/" onClick={() => setMenuOpen(false)}>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-3" to="/shop" onClick={() => setMenuOpen(false)}>
                  Shop Collection
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-3" to="/about" onClick={() => setMenuOpen(false)}>
                  About & Team
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-3 text-danger" to="/shop?category=Boots" onClick={() => setMenuOpen(false)}>
                  Clearance
                </NavLink>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-2">
              <Link to="/bag" className="btn btn-outline-dark btn-sm text-uppercase fw-semibold" onClick={() => setMenuOpen(false)}>
                Shopping Bag ({bagCount})
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;