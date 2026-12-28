import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomeView from "./components/HomeView";
import Footer from "./components/Footer";
import FilterSidebar from "./components/FilterSidebar";
import ProductCard from "./components/ProductCard";
import ProductDetail from "./components/ProductDetail";
import SkeletonGrid from "./components/SkeletonGrid";
import CartView from "./components/CartView";
import WishlistView from "./components/WishlistView";
import CompareView from "./components/CompareView";
import CheckoutView from "./components/CheckoutView";
import { toINR } from "./utils/currency";

const APP_NAME = "ShopEase";

function FakestoreShopping() {
  // Product & API state
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Navigation state: "home" | "shop" | "detail" | "cart" | "wishlist" | "compare" | "checkout"
  const [activeView, setActiveView] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Filter & Search state
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [dropdownCategory, setDropdownCategory] = useState("all");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(85000);
  const [sortBy, setSortBy] = useState("default");

  // Cart, Wishlist, Compare (load saved data from localStorage)
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("shopease_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem("shopease_wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  const [compareItems, setCompareItems] = useState([]);

  // Coupon & Toast state
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("shopease_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("shopease_wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Debounce search input (wait 400ms after user stops typing)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Helper to show a short toast message instead of alert()
  function showToast(message) {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage("");
    }, 2200);
  }

  // Load categories & products from FakeStore API
  function loadStoreData() {
    setLoading(true);
    setError(null);

    Promise.all([
      fetch("https://fakestoreapi.com/products/categories").then((res) => {
        if (!res.ok) throw new Error("Failed to load categories.");
        return res.json();
      }),
      fetch("https://fakestoreapi.com/products").then((res) => {
        if (!res.ok) throw new Error("Failed to load products.");
        return res.json();
      }),
    ])
      .then(([categoryData, productData]) => {
        setCategories(categoryData);
        setProducts(productData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong. Please try again.");
        setLoading(false);
      });
  }

  useEffect(() => {
    loadStoreData();
  }, []);

  // Category checkbox toggle
  function handleToggleCategory(category) {
    setDropdownCategory("all");
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  }

  // Category dropdown change
  function handleDropdownCategoryChange(value) {
    setDropdownCategory(value);
    setSelectedCategories([]);
  }

  // Reset all filters
  function handleResetFilters() {
    setSearchInput("");
    setDebouncedSearch("");
    setDropdownCategory("all");
    setSelectedCategories([]);
    setMaxPrice(85000);
    setSortBy("default");
  }

  // Filter & sort products
  const filteredProducts = products
    .filter((product) => {
      // Search filter (debounced)
      const matchesSearch = product.title
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase().trim());

      // Category filter (checkboxes take priority if any are checked)
      let matchesCategory = true;
      if (selectedCategories.length > 0) {
        matchesCategory = selectedCategories.includes(product.category);
      } else if (dropdownCategory !== "all") {
        matchesCategory = product.category === dropdownCategory;
      }

      // Price filter (in Rupees)
      const matchesPrice = toINR(product.price) <= maxPrice;

      return matchesSearch && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating-desc") {
        return (b.rating?.rate || 0) - (a.rating?.rate || 0);
      }
      return 0;
    });

  // Cart handlers
  function handleAddToCart(product, quantity = 1) {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }
    showToast("Added to cart!");
  }

  function handleUpdateQuantity(productId, change) {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
    showToast("Item removed from cart.");
  }

  function handleClearCart() {
    setCartItems([]);
    setAppliedCoupon(null);
    showToast("Cart cleared.");
  }

  // Wishlist handlers
  function handleToggleWishlist(product) {
    const exists = wishlistItems.some((item) => item.id === product.id);
    if (exists) {
      setWishlistItems(wishlistItems.filter((item) => item.id !== product.id));
      showToast("Removed from wishlist.");
    } else {
      setWishlistItems([...wishlistItems, product]);
      showToast("Saved to wishlist!");
    }
  }

  function handleMoveToCart(product) {
    handleAddToCart(product, 1);
    setWishlistItems(wishlistItems.filter((item) => item.id !== product.id));
  }

  // Compare handlers (limit to 3 products)
  function handleToggleCompare(product) {
    const exists = compareItems.some((item) => item.id === product.id);
    if (exists) {
      setCompareItems(compareItems.filter((item) => item.id !== product.id));
      showToast("Removed from compare.");
    } else if (compareItems.length >= 3) {
      showToast("You can compare up to 3 products.");
    } else {
      setCompareItems([...compareItems, product]);
      showToast("Added to compare!");
    }
  }

  // Coupon & price calculations
  function handleApplyCoupon(code) {
    if (code === "SAVE10") {
      setAppliedCoupon("SAVE10");
      return { success: true, message: "10% discount applied!" };
    }
    if (code === "WELCOME20") {
      setAppliedCoupon("WELCOME20");
      return { success: true, message: "20% discount applied!" };
    }
    if (code === "FLAT500") {
      setAppliedCoupon("FLAT500");
      return { success: true, message: "₹500 discount applied!" };
    }
    return {
      success: false,
      message: "Invalid coupon. Try SAVE10, WELCOME20, or FLAT500.",
    };
  }

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + toINR(item.price) * item.quantity,
    0
  );

  let discount = 0;
  if (appliedCoupon === "SAVE10") discount = Math.round(subtotal * 0.1);
  if (appliedCoupon === "WELCOME20") discount = Math.round(subtotal * 0.2);
  if (appliedCoupon === "FLAT500") discount = Math.min(500, subtotal);

  const shipping = subtotal > 0 && subtotal < 2000 ? 99 : 0;
  const total = Math.max(0, subtotal - discount + shipping);

  // Navigate helper
  function handleViewDetails(product) {
    setSelectedProduct(product);
    setActiveView("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSelectCategoryFromLanding(category) {
    setDropdownCategory(category);
    setSelectedCategories([]);
    setActiveView("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleNavigate(view) {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        appName={APP_NAME}
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        activeView={activeView}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        wishlistCount={wishlistItems.length}
        compareCount={compareItems.length}
      />

      <main className="flex-grow-1">
        {/* LANDING / HOME VIEW */}
        {activeView === "home" && (
          <HomeView
            appName={APP_NAME}
            categories={categories}
            products={products}
            loading={loading}
            wishlistItems={wishlistItems}
            compareItems={compareItems}
            onShopNow={() => handleNavigate("shop")}
            onSelectCategory={handleSelectCategoryFromLanding}
            onViewDetails={handleViewDetails}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {/* SHOP VIEW */}
        {activeView === "shop" && (
          <div className="container-fluid px-3 px-lg-4 py-4">
            {/* Hero Banner */}
            <div className="hero-banner p-4 p-md-5 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div>
                <span className="badge bg-danger mb-2">New Season Deals</span>
                <h2 className="fw-bold mb-1">
                  Discover Quality Products Everyday
                </h2>
                <p className="text-light opacity-75 mb-0">
                  Use code <strong>SAVE10</strong>, <strong>WELCOME20</strong>,
                  or <strong>FLAT500</strong> at checkout. Free shipping over
                  ₹2,000!
                </p>
              </div>
              <div className="d-flex gap-2">
                <span className="badge bg-white text-dark px-3 py-2">
                  <i className="bi bi-truck me-1"></i>Free Shipping ₹2,000+
                </span>
                <span className="badge bg-white text-dark px-3 py-2">
                  <i className="bi bi-shield-check me-1"></i>Easy Returns
                </span>
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="alert alert-danger d-flex justify-content-between align-items-center">
                <span>
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  {error}
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={loadStoreData}
                >
                  Retry
                </button>
              </div>
            )}

            <div className="row g-4">
              {/* Filter Sidebar */}
              <div className="col-12 col-lg-3 col-xl-2">
                <FilterSidebar
                  categories={categories}
                  dropdownCategory={dropdownCategory}
                  onDropdownCategoryChange={handleDropdownCategoryChange}
                  selectedCategories={selectedCategories}
                  onToggleCategory={handleToggleCategory}
                  maxPrice={maxPrice}
                  onMaxPriceChange={setMaxPrice}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  onResetFilters={handleResetFilters}
                />
              </div>

              {/* Product Grid */}
              <div className="col-12 col-lg-9 col-xl-10">
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                  <h5 className="fw-bold mb-0">
                    Products{" "}
                    <span className="text-muted fw-normal fs-6">
                      ({filteredProducts.length} found)
                    </span>
                  </h5>
                  {debouncedSearch && (
                    <span className="badge bg-light text-dark border">
                      Search: &ldquo;{debouncedSearch}&rdquo;
                    </span>
                  )}
                </div>

                {loading ? (
                  <SkeletonGrid />
                ) : filteredProducts.length === 0 ? (
                  <div className="bg-white border rounded-4 p-5 text-center">
                    <i className="bi bi-search display-4 text-muted"></i>
                    <h5 className="fw-bold mt-3">No products found</h5>
                    <p className="text-muted">
                      Try adjusting your search or filter options.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={handleResetFilters}
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="row g-3">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="col-12 col-sm-6 col-md-4 col-xl-3"
                      >
                        <ProductCard
                          product={product}
                          isWishlisted={wishlistItems.some(
                            (item) => item.id === product.id
                          )}
                          isCompared={compareItems.some(
                            (item) => item.id === product.id
                          )}
                          onViewDetails={handleViewDetails}
                          onAddToCart={handleAddToCart}
                          onToggleWishlist={handleToggleWishlist}
                          onToggleCompare={handleToggleCompare}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCT DETAIL VIEW */}
        {activeView === "detail" && (
          <ProductDetail
            product={selectedProduct}
            isWishlisted={
              selectedProduct
                ? wishlistItems.some((item) => item.id === selectedProduct.id)
                : false
            }
            isCompared={
              selectedProduct
                ? compareItems.some((item) => item.id === selectedProduct.id)
                : false
            }
            onBack={() => setActiveView("shop")}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            onToggleCompare={handleToggleCompare}
          />
        )}

        {/* CART VIEW */}
        {activeView === "cart" && (
          <CartView
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={() => setAppliedCoupon(null)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onContinueShopping={() => setActiveView("shop")}
            onProceedToCheckout={() => setActiveView("checkout")}
            subtotal={subtotal}
            discount={discount}
            shipping={shipping}
            total={total}
          />
        )}

        {/* WISHLIST VIEW */}
        {activeView === "wishlist" && (
          <WishlistView
            wishlistItems={wishlistItems}
            onRemoveFromWishlist={handleToggleWishlist}
            onMoveToCart={handleMoveToCart}
            onViewDetails={handleViewDetails}
            onContinueShopping={() => setActiveView("shop")}
          />
        )}

        {/* COMPARE VIEW */}
        {activeView === "compare" && (
          <CompareView
            compareItems={compareItems}
            onRemoveCompare={handleToggleCompare}
            onClearCompare={() => setCompareItems([])}
            onAddToCart={handleAddToCart}
            onContinueShopping={() => setActiveView("shop")}
          />
        )}

        {/* CHECKOUT VIEW */}
        {activeView === "checkout" && (
          <CheckoutView
            cartItems={cartItems}
            subtotal={subtotal}
            discount={discount}
            shipping={shipping}
            total={total}
            onOrderSuccess={() => {
              setCartItems([]);
              setAppliedCoupon(null);
            }}
            onBackToCart={() => setActiveView("cart")}
            onContinueShopping={() => setActiveView("shop")}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        appName={APP_NAME}
        categories={categories}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategoryFromLanding}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="store-toast bg-dark text-white px-3 py-2 d-flex align-items-center gap-2">
          <i className="bi bi-check-circle-fill text-success"></i>
          <span className="small">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default FakestoreShopping;
