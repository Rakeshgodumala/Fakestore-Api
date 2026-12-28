import React from "react";
import { formatINR } from "../utils/currency";

function CompareView({
  compareItems,
  onRemoveCompare,
  onClearCompare,
  onAddToCart,
  onContinueShopping,
}) {
  if (compareItems.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="bg-white border rounded-4 p-5 mx-auto" style={{ maxWidth: "520px" }}>
          <i className="bi bi-arrow-left-right display-3 text-muted"></i>
          <h4 className="fw-bold mt-3">No products to compare</h4>
          <p className="text-muted">
            Click the compare icon on up to 3 products to view them side by side.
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
          Compare Products ({compareItems.length}/3)
        </h3>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={onClearCompare}
          >
            Clear All
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={onContinueShopping}
          >
            Back to Shop
          </button>
        </div>
      </div>

      <div className="table-responsive bg-white border rounded-4">
        <table className="table table-bordered align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th style={{ width: "160px" }}>Feature</th>
              {compareItems.map((product) => (
                <th key={product.id} className="text-center">
                  <div className="d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-link text-danger p-0"
                      onClick={() => onRemoveCompare(product)}
                      title="Remove"
                    >
                      <i className="bi bi-x-circle"></i>
                    </button>
                  </div>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="compare-img my-2"
                  />
                  <div className="small fw-semibold">{product.title}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fw-semibold">Price</td>
              {compareItems.map((product) => (
                <td key={product.id} className="text-center fw-bold text-danger">
                  {formatINR(product.price)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Category</td>
              {compareItems.map((product) => (
                <td key={product.id} className="text-center text-capitalize">
                  {product.category}
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Rating</td>
              {compareItems.map((product) => (
                <td key={product.id} className="text-center">
                  <span className="badge bg-success-subtle text-success">
                    <i className="bi bi-star-fill me-1"></i>
                    {product.rating ? product.rating.rate : "0"}
                  </span>{" "}
                  <span className="small text-muted">
                    ({product.rating ? product.rating.count : "0"})
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Description</td>
              {compareItems.map((product) => (
                <td key={product.id} className="small text-muted">
                  {product.description}
                </td>
              ))}
            </tr>
            <tr>
              <td className="fw-semibold">Action</td>
              {compareItems.map((product) => (
                <td key={product.id} className="text-center">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onAddToCart(product, 1)}
                  >
                    <i className="bi bi-cart-plus me-1"></i>Add to Cart
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CompareView;
