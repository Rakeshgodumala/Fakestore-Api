import React from "react";
import ProductCard from "./ProductCard";
import SkeletonGrid from "./SkeletonGrid";

function HomeView({
  appName,
  categories,
  products,
  loading,
  wishlistItems,
  compareItems,
  onShopNow,
  onSelectCategory,
  onViewDetails,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  // Show top 4 highest-rated products as Featured
  const featuredProducts = [...products]
    .sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
    .slice(0, 4);

  // Friendly Bootstrap icons for FakeStore categories
  function getCategoryIcon(category) {
    if (category.includes("electronic")) return "bi-laptop";
    if (category.includes("jewel")) return "bi-gem";
    if (category.includes("men's")) return "bi-bag-check";
    if (category.includes("women's")) return "bi-stars";
    return "bi-tag";
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="landing-hero py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7">
              <span className="badge bg-danger-subtle text-danger px-3 py-2 rounded-pill mb-3">
                <i className="bi bi-lightning-charge-fill me-1"></i>
                New Season Collection
              </span>
              <h1 className="display-5 fw-bold text-white mb-3">
                Smart Shopping, <br className="d-none d-md-inline" />
                Made Simple with {appName}.
              </h1>
              <p className="lead text-light opacity-75 mb-4">
                Browse electronics, jewelry, and everyday fashion at great
                prices. Filter fast, compare products side by side, and save
                with instant promo codes.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-danger btn-lg px-4"
                  onClick={onShopNow}
                >
                  <i className="bi bi-bag-fill me-2"></i>Shop Now
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light btn-lg px-4"
                  onClick={() => {
                    const section = document.getElementById("featured-section");
                    if (section) {
                      section.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  Explore Featured
                </button>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="hero-stats-card p-4 rounded-4">
                <div className="row g-3 text-center">
                  <div className="col-6">
                    <div className="stat-box p-3 rounded-3">
                      <div className="fs-3 fw-bold text-white">
                        {products.length || "20"}+
                      </div>
                      <div className="small text-light opacity-75">
                        Products
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="stat-box p-3 rounded-3">
                      <div className="fs-3 fw-bold text-white">
                        {categories.length || "4"}
                      </div>
                      <div className="small text-light opacity-75">
                        Categories
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="stat-box p-3 rounded-3">
                      <div className="fs-3 fw-bold text-danger">20%</div>
                      <div className="small text-light opacity-75">
                        Code: WELCOME20
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="stat-box p-3 rounded-3">
                      <div className="fs-3 fw-bold text-success">FREE</div>
                      <div className="small text-light opacity-75">
                        Shipping ₹2,000+
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white border-bottom py-4">
        <div className="container">
          <div className="row g-3 text-center text-md-start">
            <div className="col-6 col-md-3 d-flex flex-column flex-md-row align-items-center gap-2">
              <i className="bi bi-truck fs-3 text-danger"></i>
              <div>
                <div className="fw-semibold small">Free Shipping</div>
                <div className="text-muted small">Orders over ₹2,000</div>
              </div>
            </div>
            <div className="col-6 col-md-3 d-flex flex-column flex-md-row align-items-center gap-2">
              <i className="bi bi-arrow-repeat fs-3 text-danger"></i>
              <div>
                <div className="fw-semibold small">Easy Returns</div>
                <div className="text-muted small">30-day return policy</div>
              </div>
            </div>
            <div className="col-6 col-md-3 d-flex flex-column flex-md-row align-items-center gap-2">
              <i className="bi bi-shield-check fs-3 text-danger"></i>
              <div>
                <div className="fw-semibold small">Secure Checkout</div>
                <div className="text-muted small">Validated demo flow</div>
              </div>
            </div>
            <div className="col-6 col-md-3 d-flex flex-column flex-md-row align-items-center gap-2">
              <i className="bi bi-tag fs-3 text-danger"></i>
              <div>
                <div className="fw-semibold small">Instant Coupons</div>
                <div className="text-muted small">Save up to 20%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="container py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
          <div>
            <h3 className="fw-bold mb-1">Shop by Category</h3>
            <p className="text-muted small mb-0">
              Jump straight into the collection you need.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline-dark btn-sm"
            onClick={onShopNow}
          >
            View All Products <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>

        <div className="row g-3">
          {categories.map((category) => (
            <div key={category} className="col-6 col-md-3">
              <button
                type="button"
                className="category-tile w-100 h-100 p-4 text-center"
                onClick={() => onSelectCategory(category)}
              >
                <div className="category-icon mx-auto mb-3">
                  <i className={`bi ${getCategoryIcon(category)}`}></i>
                </div>
                <div className="fw-semibold text-capitalize text-dark">
                  {category}
                </div>
                <div className="small text-muted mt-1">Explore &rarr;</div>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Featured / Top Rated Products */}
      <section id="featured-section" className="container pb-5">
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
          <div>
            <h3 className="fw-bold mb-1">Top Rated Picks</h3>
            <p className="text-muted small mb-0">
              Customer favorites with the highest ratings.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-link text-danger text-decoration-none fw-semibold p-0"
            onClick={onShopNow}
          >
            Browse full catalog <i className="bi bi-arrow-right ms-1"></i>
          </button>
        </div>

        {loading ? (
          <SkeletonGrid />
        ) : (
          <div className="row g-3">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="col-12 col-sm-6 col-md-4 col-lg-3"
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlistItems.some(
                    (item) => item.id === product.id
                  )}
                  isCompared={compareItems.some(
                    (item) => item.id === product.id
                  )}
                  onViewDetails={onViewDetails}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  onToggleCompare={onToggleCompare}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Promo Coupon Banner */}
      <section className="container pb-5">
        <div className="promo-banner p-4 p-md-5 rounded-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <h4 className="fw-bold mb-1">Save More at Checkout</h4>
            <p className="mb-0 opacity-75">
              Apply <strong>SAVE10</strong> (10% off),{" "}
              <strong>WELCOME20</strong> (20% off), or <strong>FLAT500</strong>{" "}
              (₹500 off) inside your cart.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-light fw-semibold px-4"
            onClick={onShopNow}
          >
            Start Shopping
          </button>
        </div>
      </section>
    </div>
  );
}

export default HomeView;
