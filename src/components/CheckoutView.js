import React, { useState } from "react";
import { formatINR, formatAmountINR } from "../utils/currency";

function CheckoutView({
  cartItems,
  subtotal,
  discount,
  shipping,
  total,
  onOrderSuccess,
  onBackToCart,
  onContinueShopping,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    paymentMethod: "cod",
  });
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;

    // Only allow numbers and maximum 10 digits for phone
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData({
        ...formData,
        phone: digitsOnly,
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (!formData.address.trim()) {
      newErrors.address = "Shipping address is required.";
    }
    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }
    if (!/^\d{5,6}$/.test(formData.zip.trim())) {
      newErrors.zip = "Enter a valid 5 or 6 digit PIN/ZIP code.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const generatedId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    onOrderSuccess();
  }

  if (orderId) {
    return (
      <div className="container py-5 text-center">
        <div
          className="bg-white border rounded-4 p-5 mx-auto"
          style={{ maxWidth: "560px" }}
        >
          <i className="bi bi-check-circle-fill display-3 text-success"></i>
          <h3 className="fw-bold mt-3">Order Placed Successfully!</h3>
          <p className="text-muted mb-1">
            Thank you, <strong>{formData.fullName}</strong>.
          </p>
          <p className="text-muted">
            Your order ID is <strong className="text-dark">{orderId}</strong>.
          </p>
          <button
            type="button"
            className="btn btn-danger mt-3"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-3"
        onClick={onBackToCart}
      >
        <i className="bi bi-arrow-left me-1"></i>Back to Cart
      </button>

      <h3 className="fw-bold mb-4">Checkout</h3>

      <div className="row g-4">
        {/* Form */}
        <div className="col-12 col-lg-7">
          <form
            onSubmit={handleSubmit}
            className="bg-white border rounded-4 p-4"
            noValidate
          >
            <h5 className="fw-bold mb-3">Shipping Details</h5>

            <div className="row g-3">
              <div className="col-12">
                <label className="form-label small fw-semibold">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  className={`form-control ${
                    errors.fullName ? "is-invalid" : ""
                  }`}
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <div className="invalid-feedback">{errors.fullName}</div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small fw-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small fw-semibold">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  inputMode="numeric"
                  maxLength={10}
                  className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                />
                {errors.phone && (
                  <div className="invalid-feedback">{errors.phone}</div>
                )}
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold">Address</label>
                <input
                  type="text"
                  name="address"
                  className={`form-control ${
                    errors.address ? "is-invalid" : ""
                  }`}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Main Street, Apt 4B"
                />
                {errors.address && (
                  <div className="invalid-feedback">{errors.address}</div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small fw-semibold">City</label>
                <input
                  type="text"
                  name="city"
                  className={`form-control ${errors.city ? "is-invalid" : ""}`}
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Hyderabad"
                />
                {errors.city && (
                  <div className="invalid-feedback">{errors.city}</div>
                )}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label small fw-semibold">
                  PIN / ZIP Code
                </label>
                <input
                  type="text"
                  name="zip"
                  className={`form-control ${errors.zip ? "is-invalid" : ""}`}
                  value={formData.zip}
                  onChange={handleChange}
                  placeholder="500001"
                />
                {errors.zip && (
                  <div className="invalid-feedback">{errors.zip}</div>
                )}
              </div>

              <div className="col-12">
                <label className="form-label small fw-semibold">
                  Payment Method
                </label>
                <select
                  name="paymentMethod"
                  className="form-select"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="cod">Cash on Delivery</option>
                  <option value="card">Credit / Debit Card (Demo)</option>
                  <option value="upi">UPI (Demo)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-danger w-100 mt-4">
              Place Order ({formatAmountINR(total)})
            </button>
          </form>
        </div>

        {/* Summary */}
        <div className="col-12 col-lg-5">
          <div className="bg-white border rounded-4 p-4">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            <div className="d-flex flex-column gap-2 mb-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="d-flex justify-content-between small"
                >
                  <span className="text-truncate me-2">
                    {item.title} x {item.quantity}
                  </span>
                  <span className="fw-semibold">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <hr />
            <div className="d-flex justify-content-between mb-1 small">
              <span className="text-muted">Subtotal</span>
              <span>{formatAmountINR(subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-1 small">
              <span className="text-muted">Discount</span>
              <span className="text-success">-{formatAmountINR(discount)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2 small">
              <span className="text-muted">Shipping</span>
              <span>{shipping === 0 ? "FREE" : formatAmountINR(shipping)}</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span>{formatAmountINR(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutView;
