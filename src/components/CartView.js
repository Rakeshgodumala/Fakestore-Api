import React, { useState } from "react";
import { formatINR, formatAmountINR } from "../utils/currency";

function CartView({
  cartItems,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
  onProceedToCheckout,
  subtotal,
  discount,
  shipping,
  total,
}) {
  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  function handleCouponSubmit(e) {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const result = onApplyCoupon(code);
    setCouponMessage(result.message);
    if (result.success) {
      setCouponInput("");
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="bg-white border rounded-4 p-5 mx-auto" style={{ maxWidth: "520px" }}>
          <i className="bi bi-cart-x display-3 text-muted"></i>
          <h4 className="fw-bold mt-3">Your cart is empty</h4>
          <p className="text-muted">
            Looks like you haven&apos;t added any products yet.
          </p>
          <button
            type="button"
            className="btn btn-danger mt-2"
            onClick={onContinueShopping}
          >
            <i className="bi bi-bag me-1"></i>Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="fw-bold mb-0">
          Shopping Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
        </h3>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={onClearCart}
        >
          <i className="bi bi-trash me-1"></i>Clear Cart
        </button>
      </div>

      <div className="row g-4">
        {/* Cart Items List */}
        <div className="col-12 col-lg-8">
          <div className="d-flex flex-column gap-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border rounded-4 p-3 d-flex flex-wrap align-items-center gap-3"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "80px", height: "80px", objectFit: "contain" }}
                />

                <div className="flex-grow-1" style={{ minWidth: "180px" }}>
                  <span className="text-uppercase small text-muted">
                    {item.category}
                  </span>
                  <h6 className="fw-semibold mb-1">{item.title}</h6>
                  <div className="fw-bold text-danger">
                    {formatINR(item.price)}
                  </div>
                </div>

                {/* Quantity controls */}
                <div className="input-group" style={{ width: "120px" }}>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => onUpdateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <input
                    type="text"
                    className="form-control form-control-sm text-center"
                    value={item.quantity}
                    readOnly
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => onUpdateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>

                <div className="text-end" style={{ minWidth: "90px" }}>
                  <div className="fw-bold">
                    {formatINR(item.price * item.quantity)}
                  </div>
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-danger text-decoration-none p-0 mt-1"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-12 col-lg-4">
          <div className="bg-white border rounded-4 p-4">
            <h5 className="fw-bold mb-3">Order Summary</h5>

            {/* Coupon Code */}
            <form onSubmit={handleCouponSubmit} className="mb-3">
              <label className="form-label small fw-semibold text-muted">
                Coupon Code (try SAVE10, WELCOME20, FLAT500)
              </label>
              <div className="input-group input-group-sm">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                />
                <button type="submit" className="btn btn-dark">
                  Apply
                </button>
              </div>
              {couponMessage && (
                <div className="small mt-1 text-muted">{couponMessage}</div>
              )}
              {appliedCoupon && (
                <div className="d-flex justify-content-between align-items-center bg-success-subtle text-success rounded p-2 mt-2 small">
                  <span>
                    <i className="bi bi-tag-fill me-1"></i>
                    Coupon <strong>{appliedCoupon}</strong> applied
                  </span>
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-danger p-0"
                    onClick={() => {
                      onRemoveCoupon();
                      setCouponMessage("");
                    }}
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            <hr />

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Subtotal</span>
              <span>{formatAmountINR(subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Discount</span>
              <span className="text-success">-{formatAmountINR(discount)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Shipping</span>
              <span>{shipping === 0 ? "FREE" : formatAmountINR(shipping)}</span>
            </div>
            {shipping > 0 && (
              <div className="small text-muted mb-2">
                Add {formatAmountINR(2000 - subtotal)} more for free shipping!
              </div>
            )}

            <hr />

            <div className="d-flex justify-content-between fs-5 fw-bold mb-3">
              <span>Total</span>
              <span>{formatAmountINR(total)}</span>
            </div>

            <button
              type="button"
              className="btn btn-danger w-100 mb-2"
              onClick={onProceedToCheckout}
            >
              Proceed to Checkout
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary w-100 btn-sm"
              onClick={onContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartView;
