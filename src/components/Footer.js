import React from "react";

function Footer({ appName, categories, onNavigate, onSelectCategory }) {
  return (
    <footer className="store-footer mt-auto pt-5 pb-3">
      <div className="container">
        <div className="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          {/* Brand Info */}
          <div className="col-12 col-md-4">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="brand-mark">
                <i className="bi bi-bag-heart-fill"></i>
              </span>
              <span className="fw-bold fs-5 text-white">{appName}</span>
            </div>
            <p className="small text-secondary mb-3">
              A modern online storefront for electronics, jewelry, and fashion.
              Built with React.js, Bootstrap 5, and the FakeStore API.
            </p>
            <div className="d-flex gap-3">
              <span className="footer-icon" title="GitHub">
                <i className="bi bi-github"></i>
              </span>
              <span className="footer-icon" title="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </span>
              <span className="footer-icon" title="Email">
                <i className="bi bi-envelope-fill"></i>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-2">
            <h6 className="text-white fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              <li>
                <button
                  type="button"
                  className="footer-link btn btn-link p-0 text-decoration-none"
                  onClick={() => onNavigate("home")}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link btn btn-link p-0 text-decoration-none"
                  onClick={() => onNavigate("shop")}
                >
                  Shop All
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link btn btn-link p-0 text-decoration-none"
                  onClick={() => onNavigate("wishlist")}
                >
                  Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link btn btn-link p-0 text-decoration-none"
                  onClick={() => onNavigate("compare")}
                >
                  Compare
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-6 col-md-3">
            <h6 className="text-white fw-semibold mb-3">Categories</h6>
            <ul className="list-unstyled small d-flex flex-column gap-2 mb-0">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    className="footer-link btn btn-link p-0 text-decoration-none text-capitalize"
                    onClick={() => onSelectCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Offers / Info */}
          <div className="col-12 col-md-3">
            <h6 className="text-white fw-semibold mb-3">Active Coupons</h6>
            <ul className="list-unstyled small text-secondary d-flex flex-column gap-2 mb-0">
              <li>
                <code className="text-light">SAVE10</code> &mdash; 10% off order
              </li>
              <li>
                <code className="text-light">WELCOME20</code> &mdash; 20% off
                order
              </li>
              <li>
                <code className="text-light">FLAT500</code> &mdash; ₹500 instant
                off
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="d-flex flex-wrap justify-content-between align-items-center pt-3 small text-secondary gap-2">
          <span>
            &copy; {new Date().getFullYear()} {appName}. All rights reserved.
          </span>
          <span>Demo e-commerce project built with React &amp; Bootstrap 5</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
