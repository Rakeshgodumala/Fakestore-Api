import React, { useState } from "react";
import { formatINR } from "../utils/currency";

function ProductDetail({
  product,
  isWishlisted,
  isCompared,
  onBack,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return null;
  }

  const originalPrice = product.price * 1.2;

  return (
    <div className="container py-4">
      <button
        type="button"
        className="btn btn-outline-secondary btn-sm mb-4"
        onClick={onBack}
      >
        <i className="bi bi-arrow-left me-1"></i>Back to Products
      </button>

      <div className="row g-4 align-items-start">
        <div className="col-12 col-md-5">
          <div className="detail-img-box">
            <img src={product.image} alt={product.title} />
          </div>
        </div>

        <div className="col-12 col-md-7">
          <div className="bg-white border rounded-4 p-4">
            <span className="badge bg-light text-dark border text-uppercase mb-2">
              {product.category}
            </span>

            <h3 className="fw-bold mb-2">{product.title}</h3>

            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="badge bg-success">
                <i className="bi bi-star-fill me-1"></i>
                {product.rating ? product.rating.rate : "0"}
              </span>
              <span className="text-muted small">
                {product.rating ? product.rating.count : "0"} verified ratings
              </span>
            </div>

            <div className="d-flex align-items-baseline gap-2 mb-3">
              <span className="fs-2 fw-bold text-dark">
                {formatINR(product.price)}
              </span>
              <span className="text-muted text-decoration-line-through fs-5">
                {formatINR(originalPrice)}
              </span>
              <span className="badge bg-danger-subtle text-danger">
                Save 17%
              </span>
            </div>

            <p className="text-secondary lh-lg mb-4">{product.description}</p>

            {/* Quantity selector */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="fw-semibold small">Quantity:</span>
              <div className="input-group" style={{ width: "130px" }}>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                >
                  -
                </button>
                <input
                  type="text"
                  className="form-control form-control-sm text-center"
                  value={quantity}
                  readOnly
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-danger px-4"
                onClick={() => onAddToCart(product, quantity)}
              >
                <i className="bi bi-cart-plus me-2"></i>Add to Cart
              </button>

              <button
                type="button"
                className={`btn ${
                  isWishlisted ? "btn-outline-danger" : "btn-outline-secondary"
                }`}
                onClick={() => onToggleWishlist(product)}
              >
                <i
                  className={`bi ${
                    isWishlisted ? "bi-heart-fill" : "bi-heart"
                  } me-1`}
                ></i>
                {isWishlisted ? "Wishlisted" : "Wishlist"}
              </button>

              <button
                type="button"
                className={`btn ${
                  isCompared ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => onToggleCompare(product)}
              >
                <i className="bi bi-arrow-left-right me-1"></i>
                {isCompared ? "In Compare" : "Compare"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
