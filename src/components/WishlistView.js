import React from "react";
import { formatINR } from "../utils/currency";

function WishlistView({
  wishlistItems,
  onRemoveFromWishlist,
  onMoveToCart,
  onViewDetails,
  onContinueShopping,
}) {
  if (wishlistItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="bg-white border rounded-4 p-5 mx-auto" style={{ maxWidth: "520px" }}>
          <i className="bi bi-heart display-3 text-muted"></i>
          <h4 className="fw-bold mt-3">Your wishlist is empty</h4>
          <p className="text-muted">
            Save products you love by clicking the heart icon.
          </p>
          <button
            type="button"
            className="btn btn-danger mt-2"
            onClick={onContinueShopping}
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold mb-0">
          My Wishlist ({wishlistItems.length})
        </h3>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={onContinueShopping}
        >
          Back to Shop
        </button>
      </div>

      <div className="row g-3">
        {wishlistItems.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="product-card h-100 d-flex flex-column">
              <div
                className="product-img-wrap"
                onClick={() => onViewDetails(product)}
              >
                <img src={product.image} alt={product.title} />
              </div>
              <div className="p-3 d-flex flex-column flex-grow-1 border-top">
                <h6
                  className="product-title mb-2"
                  onClick={() => onViewDetails(product)}
                >
                  {product.title}
                </h6>
                <div className="fs-5 fw-bold mb-3 mt-auto">
                  {formatINR(product.price)}
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm flex-grow-1"
                    onClick={() => onMoveToCart(product)}
                  >
                    <i className="bi bi-cart-plus me-1"></i>Move to Cart
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => onRemoveFromWishlist(product)}
                    title="Remove"
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WishlistView;
