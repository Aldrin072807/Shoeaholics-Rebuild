import { Link } from "react-router-dom";

function PromoBanner({ badge, headline, subheadline, description, ctaText, ctaLink }) {
  return (
    <section className="bg-dark text-white py-5 my-3 rounded-3 shadow-sm">
      <div className="container py-4 text-center">
        <span className="badge bg-success text-uppercase px-3 py-2 mb-3">
          {badge}
        </span>
        <h1 className="display-4 fw-bold mb-2">{headline}</h1>
        <p className="h4 text-warning fw-semibold mb-3">{subheadline}</p>
        <p className="lead text-light mx-auto mb-4" style={{ maxWidth: "650px" }}>
          {description}
        </p>
        <Link to={ctaLink} className="btn btn-light btn-lg px-5 fw-bold text-uppercase">
          {ctaText}
        </Link>
      </div>
    </section>
  );
}

export default PromoBanner;