import React from "react";
import { formatINR } from "../utils/currency";

function ProductCard({
  product,
  isWishlisted,
  isCompared,
  onViewDetails,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  // Simple display discount (20% higher original price) for visual storefront polish
  const originalPrice = product.price * 1.2;

  return (
    <div className="product-card h-100 d-flex flex-column">
      {/* Image Section */}
      <div className="product-img-wrap" onClick={() => onViewDetails(product)}>
        <span className="badge bg-danger position-absolute top-0 start-0 m-2">
          17% OFF
        </span>

        {/* Wishlist & Compare floating buttons */}
        <div
          className="position-absolute top-0 end-0 m-2 d-flex flex-column gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className={`card-action-btn ${
              isWishlisted ? "text-danger" : "text-secondary"
            }`}
            onClick={() => onToggleWishlist(product)}
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            <i
              className={`bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}`}
            ></i>
          </button>
          <button
            type="button"
            className={`card-action-btn ${
              isCompared ? "text-primary border-primary" : "text-secondary"
            }`}
            onClick={() => onToggleCompare(product)}
            title={isCompared ? "Remove from Compare" : "Compare Product"}
          >
            <i className="bi bi-arrow-left-right"></i>
          </button>
        </div>

        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      {/* Info Section */}
      <div className="p-3 d-flex flex-column flex-grow-1 border-top">
        <span className="text-uppercase small text-muted mb-1">
          {product.category}
        </span>

        <h6
          className="product-title mb-2"
          onClick={() => onViewDetails(product)}
        >
          {product.title}
        </h6>

        {/* Rating */}
        <div className="d-flex align-items-center gap-1 small mb-2">
          <span className="badge bg-success-subtle text-success">
            <i className="bi bi-star-fill me-1"></i>
            {product.rating ? product.rating.rate : "0"}
          </span>
          <span className="text-muted">
            ({product.rating ? product.rating.count : "0"} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="d-flex align-items-baseline gap-2 mb-3 mt-auto">
          <span className="fs-5 fw-bold text-dark">
            {formatINR(product.price)}
          </span>
          <span className="small text-muted text-decoration-line-through">
            {formatINR(originalPrice)}
          </span>
        </div>

        {/* Actions */}
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-danger btn-sm flex-grow-1"
            onClick={() => onAddToCart(product, 1)}
          >
            <i className="bi bi-cart-plus me-1"></i>Add to Cart
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={() => onViewDetails(product)}
            title="View Details"
          >
            <i className="bi bi-eye"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
