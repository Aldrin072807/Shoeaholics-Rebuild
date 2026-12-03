import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { productsList } from "../data/shoeaholicsData";

function Shop({ onAddToBag }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Shoes", "Bags", "Boots"];

  const filteredProducts = productsList.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold text-uppercase">Shoeaholics Collection</h1>
        <p className="text-muted">
          Filter by category or search designer brands including Kurt Geiger London and Carvela.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="row g-3 align-items-center mb-4">
        <div className="col-12 col-md-6">
          <div className="btn-group" role="group" aria-label="Category filter">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm text-uppercase fw-semibold ${
                  selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="col-12 col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search by product name or brand..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="alert alert-secondary text-center my-5">
          No items match your current filter. Try clearing your search.
        </div>
      ) : (
        <div className="row">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToBag={onAddToBag}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Shop;