import { useState } from "react";
import { Link } from "react-router-dom";

function Bag({ bagItems, onRemoveFromBag, onClearBag }) {
  const [promoCode, setPromoCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  const subtotal = bagItems.reduce((sum, item) => sum + item.salePrice * item.quantity, 0);
  const discountAmount = discountApplied ? subtotal * 0.25 : 0;
  const finalTotal = subtotal - discountAmount;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "CYBER25") {
      setDiscountApplied(true);
    }
  };

  const handleCheckout = () => {
    setOrderSubmitted(true);
    onClearBag();
  };

  return (
    <div className="container py-5">
      <h1 className="fw-bold text-uppercase mb-4">Your Shopping Bag</h1>

      {orderSubmitted && (
        <div className="alert alert-success" role="alert">
          Order placed successfully! Thank you for shopping with Shoeaholics.
        </div>
      )}

      {bagItems.length === 0 ? (
        <div className="text-center py-5 bg-light rounded">
          <h4 className="mb-3">Your bag is currently empty</h4>
          <p className="text-muted mb-4">
            Explore our Cyber Week event for up to 70% off designer heels and handbags.
          </p>
          <Link to="/shop" className="btn btn-dark text-uppercase px-4">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-12 col-lg-8">
            {bagItems.map((item) => (
              <div
                key={item.id}
                className="card mb-3 border-0 shadow-sm p-3 d-flex flex-row align-items-center justify-content-between"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="rounded object-fit-cover"
                    style={{ width: "80px", height: "80px" }}
                  />
                  <div>
                    <small className="text-muted text-uppercase fw-bold">{item.brand}</small>
                    <h6 className="fw-bold mb-1">{item.name}</h6>
                    <p className="small mb-0">
                      £{item.salePrice.toFixed(2)} x {item.quantity}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => onRemoveFromBag(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="col-12 col-lg-4">
            <div className="card border-0 shadow-sm p-4 bg-light">
              <h5 className="fw-bold text-uppercase mb-3">Order Summary</h5>

              <form onSubmit={handleApplyPromo} className="mb-3">
                <label className="form-label small fw-semibold">Promo Code (Try: CYBER25)</label>
                <div className="input-group input-group-sm">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="CYBER25"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button className="btn btn-outline-dark" type="submit">
                    Apply
                  </button>
                </div>
                {discountApplied && (
                  <small className="text-success d-block mt-1">
                    25% Cyber Week discount applied!
                  </small>
                )}
              </form>

              <div className="d-flex justify-content-between small mb-2">
                <span>Subtotal:</span>
                <span>£{subtotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between small text-success mb-2">
                <span>Cyber25 Savings:</span>
                <span>-£{discountAmount.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between small mb-3">
                <span>Shipping:</span>
                <span>{finalTotal >= 70 ? "FREE" : "£4.99"}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                <span>Total:</span>
                <span>£{(finalTotal >= 70 ? finalTotal : finalTotal + 4.99).toFixed(2)}</span>
              </div>

              <button
                type="button"
                className="btn btn-dark w-100 text-uppercase fw-bold"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Bag;