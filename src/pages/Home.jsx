import { Link } from "react-router-dom";
import PromoBanner from "../components/PromoBanner";
import ProductCard from "../components/ProductCard";
import TeamCard from "../components/TeamCard";
import { promoOffers, productsList, giftGuides, teamMembers } from "../data/shoeaholicsData";

function Home({ onAddToBag }) {
  const featuredProducts = productsList.slice(0, 4);
  const dailyDeals = productsList.slice(4, 8);

  return (
    <div className="container">
      {/* Main Cyber Week Hero Banner */}
      <PromoBanner {...promoOffers[0]} />

      {/* Informative Section: Who They Are & What They Do */}
      <section className="py-5 my-4 bg-light rounded-3 px-4">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-6">
            <span className="text-uppercase text-success fw-bold small">Who We Are</span>
            <h2 className="fw-bold mt-1 mb-3">Designer Footwear & Bags at Outlet Prices</h2>
            <p className="text-secondary">
              Operated by <strong>Kurt Geiger</strong>, Shoeaholics is the premier online destination for luxury shoes, boots, and accessories at up to 70% off original retail prices. We curate coveted styles from Kurt Geiger London, Carvela, KG Kurt Geiger, and Miss KG.
            </p>
            <p className="text-secondary mb-4">
              <strong>What We Do:</strong> We bridge high-fashion British design with accessible pricing, offering daily flash deals, seasonal clearance events, and curated gifting collections delivered straight to your door.
            </p>
            <Link to="/about" className="btn btn-dark text-uppercase small fw-semibold px-4">
              Learn More About Us
            </Link>
          </div>
          <div className="col-12 col-lg-6">
            <div className="row g-3 text-center">
              <div className="col-6">
                <div className="p-4 bg-white rounded shadow-sm">
                  <h3 className="fw-bold text-dark mb-1">70%</h3>
                  <p className="small text-muted mb-0">Maximum Outlet Savings</p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-4 bg-white rounded shadow-sm">
                  <h3 className="fw-bold text-dark mb-1">100%</h3>
                  <p className="small text-muted mb-0">Authentic Designer Brands</p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-4 bg-white rounded shadow-sm">
                  <h3 className="fw-bold text-dark mb-1">£70+</h3>
                  <p className="small text-muted mb-0">Free Standard Delivery</p>
                </div>
              </div>
              <div className="col-6">
                <div className="p-4 bg-white rounded shadow-sm">
                  <h3 className="fw-bold text-dark mb-1">24/7</h3>
                  <p className="small text-muted mb-0">Daily Online Flash Drops</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cyber Week Picks */}
      <section className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-uppercase mb-0">Trending Cyber Week Picks</h3>
          <Link to="/shop" className="btn btn-outline-dark btn-sm text-uppercase">
            View All
          </Link>
        </div>
        <div className="row">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToBag={onAddToBag} />
          ))}
        </div>
      </section>

      {/* Daily Deals Section */}
      <section className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-bold text-uppercase mb-0">Daily Deals & Clearance</h3>
          <Link to="/shop" className="btn btn-outline-dark btn-sm text-uppercase">
            Shop Clearance
          </Link>
        </div>
        <div className="row">
          {dailyDeals.map((product) => (
            <ProductCard key={product.id} product={product} onAddToBag={onAddToBag} />
          ))}
        </div>
      </section>

      {/* Gifting by Price Tier */}
      <section className="py-4">
        <h3 className="fw-bold text-uppercase text-center mb-4">Holiday Gifting Guide</h3>
        <div className="row g-4">
          {giftGuides.map((gift) => (
            <div key={gift.id} className="col-12 col-md-4">
              <div className="card border-0 shadow-sm h-100 text-center overflow-hidden">
                <img
                  src={gift.imageUrl}
                  alt={gift.title}
                  className="w-100 object-fit-cover"
                  style={{ height: "240px" }}
                />
                <div className="card-body">
                  <h4 className="fw-bold">{gift.title}</h4>
                  <p className="text-muted small">{gift.subtitle}</p>
                  <Link to="/shop" className="btn btn-outline-dark btn-sm text-uppercase fw-semibold">
                    Shop Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Team Preview on Landing Page */}
      <section className="py-5">
        <div className="text-center mb-4">
          <span className="text-uppercase text-success fw-bold small">Leadership</span>
          <h3 className="fw-bold">Meet The Team Behind Shoeaholics</h3>
        </div>
        <div className="row">
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;