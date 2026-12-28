import React from "react";

function FilterSidebar({
  categories,
  dropdownCategory,
  onDropdownCategoryChange,
  selectedCategories,
  onToggleCategory,
  maxPrice,
  onMaxPriceChange,
  sortBy,
  onSortChange,
  onResetFilters,
}) {
  return (
    <div className="filter-card p-3 filter-sticky">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="mb-0 fw-bold">
          <i className="bi bi-funnel me-2"></i>Filters
        </h6>
        <button
          type="button"
          className="btn btn-link btn-sm text-danger text-decoration-none p-0"
          onClick={onResetFilters}
        >
          Reset
        </button>
      </div>

      {/* Category Dropdown */}
      <div className="mb-3">
        <label className="form-label small fw-semibold text-muted">
          Category Dropdown
        </label>
        <select
          className="form-select form-select-sm"
          value={dropdownCategory}
          onChange={(e) => onDropdownCategoryChange(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.toUpperCase()}
            </option>
          ))}
        </select>
      </div>

      {/* Multiple Category Checkboxes */}
      <div className="mb-3">
        <label className="form-label small fw-semibold text-muted">
          Select Multiple Categories
        </label>
        <div className="d-flex flex-column gap-1">
          {categories.map((category) => (
            <div className="form-check" key={category}>
              <input
                className="form-check-input"
                type="checkbox"
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onChange={() => onToggleCategory(category)}
              />
              <label
                className="form-check-label small text-capitalize"
                htmlFor={`cat-${category}`}
              >
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center">
          <label className="form-label small fw-semibold text-muted mb-1">
            Max Price
          </label>
          <span className="badge bg-light text-dark border">
            ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>
        <input
          type="range"
          className="form-range"
          min="1000"
          max="85000"
          step="1000"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(Number(e.target.value))}
        />
        <div className="d-flex justify-content-between small text-muted">
          <span>₹1,000</span>
          <span>₹85,000</span>
        </div>
      </div>

      {/* Sort Dropdown */}
      <div>
        <label className="form-label small fw-semibold text-muted">
          Sort By
        </label>
        <select
          className="form-select form-select-sm"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Highest Rated</option>
        </select>
      </div>
    </div>
  );
}

export default FilterSidebar;
