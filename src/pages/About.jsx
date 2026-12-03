import TeamCard from "../components/TeamCard";
import { teamMembers } from "../data/shoeaholicsData";

function About() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center mb-5">
        <div className="col-12 col-lg-8 text-center">
          <span className="badge bg-dark text-uppercase px-3 py-2 mb-3">Our Story</span>
          <h1 className="fw-bold mb-3">About Shoeaholics</h1>
          <p className="lead text-muted">
            Operated by Kurt Geiger, Shoeaholics brings iconic British footwear and accessories to savvy fashion lovers at unbeatable outlet prices.
          </p>
        </div>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4">
            <h5 className="fw-bold">Who We Are</h5>
            <p className="text-secondary small mb-0">
              Founded as the official outlet platform of the Kurt Geiger Group, we serve millions of footwear enthusiasts across the UK and internationally.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4">
            <h5 className="fw-bold">What We Do</h5>
            <p className="text-secondary small mb-0">
              We source end-of-season luxury heels, leather boots, and statement handbags, offering discounts of up to 70% off alongside exclusive promo events.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="card h-100 border-0 shadow-sm p-4">
            <h5 className="fw-bold">Customer Promise</h5>
            <p className="text-secondary small mb-0">
              Every item is 100% genuine, backed by transparent returns, student and NHS discounts, and free delivery on orders over £70.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center mb-4">
        <h2 className="fw-bold">Executive Leadership</h2>
        <p className="text-muted">The visionaries behind Kurt Geiger and Shoeaholics.</p>
      </div>

      <div className="row">
        {teamMembers.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}

export default About;