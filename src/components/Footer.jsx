import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [email, setEmail] = useState("");
  const [preference, setPreference] = useState("women");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-light border-top mt-5 pt-5 pb-4">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom">
          <div className="col-6 col-md-2">
            <h6 className="fw-bold text-uppercase small mb-3">Customer Services</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Help Centre</Link></li>
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Delivery & Services</Link></li>
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Returns & Exchanges</Link></li>
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Track My Order</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h6 className="fw-bold text-uppercase small mb-3">About Shoeaholics</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">About Us</Link></li>
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Our Leadership Team</Link></li>
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Accessibility</Link></li>
              <li className="mb-2"><Link to="/about" className="text-decoration-none text-muted">Our Policies</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-3">
            <h6 className="fw-bold text-uppercase small mb-3">Offers</h6>
            <ul className="list-unstyled small">
              <li className="mb-2"><Link to="/shop" className="text-decoration-none text-muted">Shoeaholics Discount Codes</Link></li>
              <li className="mb-2"><Link to="/shop" className="text-decoration-none text-muted">NHS Discount</Link></li>
              <li className="mb-2"><Link to="/shop" className="text-decoration-none text-muted">Teacher Discount</Link></li>
              <li className="mb-2"><Link to="/shop" className="text-decoration-none text-muted">Student & Graduate Discount</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-5">
            <h6 className="fw-bold text-uppercase small mb-3">
              Sign up to our emails for free shipping on your first order over £70
            </h6>
            {subscribed ? (
              <div className="alert alert-success py-2 small" role="alert">
                Thank you for subscribing! Use code <strong>WELCOME70</strong> at checkout.
              </div>
            ) : (
              <form onSubmit={handleSubscribe}>
                <div className="input-group mb-2">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button className="btn btn-dark px-4 text-uppercase small fw-bold" type="submit">
                    Sign Up
                  </button>
                </div>
                <div className="d-flex gap-3 small mb-2">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="genderPref"
                      id="prefWomen"
                      checked={preference === "women"}
                      onChange={() => setPreference("women")}
                    />
                    <label className="form-check-label" htmlFor="prefWomen">
                      Women
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="genderPref"
                      id="prefMen"
                      checked={preference === "men"}
                      onChange={() => setPreference("men")}
                    />
                    <label className="form-check-label" htmlFor="prefMen">
                      Men
                    </label>
                  </div>
                </div>
              </form>
            )}
            <p className="text-muted" style={{ fontSize: "0.75rem" }}>
              Offer valid for 3 months from sign up, T&Cs apply. Unsubscribe at any time.
            </p>
          </div>
        </div>

        <div className="text-center text-muted small pt-3">
          © 2026 Shoeaholics Ltd. Operated by Kurt Geiger. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;