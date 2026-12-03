function ProductCard({ product, onAddToBag }) {
  return (
    <div className="col-12 col-sm-6 col-lg-3 mb-4">
      <div className="card h-100 border-0 shadow-sm">
        <div className="position-relative overflow-hidden bg-light" style={{ height: "250px" }}>
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-100 h-100 object-fit-cover"
          />
          <span className="badge bg-danger position-absolute top-0 start-0 m-2">
            {product.discountTag}
          </span>
        </div>

        <div className="card-body d-flex flex-column text-center">
          <p className="text-muted small fw-bold text-uppercase mb-1">
            {product.brand}
          </p>
          <h5 className="card-title fs-6 fw-semibold mb-2">{product.name}</h5>
          <p className="card-text small text-secondary mb-3">
            {product.description}
          </p>

          <div className="mt-auto">
            <div className="mb-3">
              <span className="text-muted text-decoration-line-through me-2">
                £{product.originalPrice.toFixed(2)}
              </span>
              <span className="fw-bold text-dark fs-5">
                £{product.salePrice.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-dark w-100 text-uppercase small fw-semibold"
              onClick={() => onAddToBag(product)}
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;