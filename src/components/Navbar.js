import React from "react";

function Navbar({
  appName,
  searchInput,
  onSearchChange,
  activeView,
  onNavigate,
  cartCount,
  wishlistCount,
  compareCount,
}) {
  return (
    <nav className="store-navbar py-2 px-3">
      <div className="container-fluid d-flex flex-wrap align-items-center justify-content-between gap-2">
        {/* Brand */}
        <button
          type="button"
          className="btn btn-link text-decoration-none text-dark d-flex align-items-center gap-2 p-0"
          onClick={() => onNavigate("home")}
        >
          <span className="brand-mark">
            <i className="bi bi-bag-heart-fill"></i>
          </span>
          <span className="fw-bold fs-5">{appName}</span>
        </button>

        {/* Search Bar */}
        <div className="flex-grow-1 mx-lg-4" style={{ maxWidth: "460px" }}>
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control bg-light border-start-0"
              placeholder="Search products..."
              value={searchInput}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeView !== "shop") {
                  onNavigate("shop");
                }
              }}
            />
            {searchInput && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => onSearchChange("")}
                title="Clear search"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className={`btn btn-sm ${
              activeView === "shop" ? "btn-dark" : "btn-outline-secondary"
            }`}
            onClick={() => onNavigate("shop")}
          >
            <i className="bi bi-grid me-1"></i>
            <span className="d-none d-sm-inline">Shop</span>
          </button>

          <button
            type="button"
            className={`btn btn-sm position-relative ${
              activeView === "compare" ? "btn-dark" : "btn-outline-secondary"
            }`}
            onClick={() => onNavigate("compare")}
            title="Compare Products"
          >
            <i className="bi bi-arrow-left-right me-1"></i>
            <span className="d-none d-md-inline">Compare</span>
            {compareCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                {compareCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className={`btn btn-sm position-relative ${
              activeView === "wishlist" ? "btn-dark" : "btn-outline-secondary"
            }`}
            onClick={() => onNavigate("wishlist")}
            title="Wishlist"
          >
            <i className="bi bi-heart me-1"></i>
            <span className="d-none d-md-inline">Wishlist</span>
            {wishlistCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className={`btn btn-sm position-relative ${
              activeView === "cart" ? "btn-danger" : "btn-outline-danger"
            }`}
            onClick={() => onNavigate("cart")}
            title="Shopping Cart"
          >
            <i className="bi bi-cart3 me-1"></i>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
