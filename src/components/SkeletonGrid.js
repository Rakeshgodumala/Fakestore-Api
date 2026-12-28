import React from "react";

function SkeletonGrid() {
  const placeholders = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="row g-3">
      {placeholders.map((item) => (
        <div key={item} className="col-12 col-sm-6 col-md-4 col-xl-3">
          <div className="product-card h-100 p-3">
            <div className="skeleton-box mb-3" style={{ height: "180px" }}></div>
            <div
              className="skeleton-box mb-2"
              style={{ height: "16px", width: "45%" }}
            ></div>
            <div
              className="skeleton-box mb-2"
              style={{ height: "18px", width: "95%" }}
            ></div>
            <div
              className="skeleton-box mb-3"
              style={{ height: "18px", width: "70%" }}
            ></div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div
                className="skeleton-box"
                style={{ height: "22px", width: "35%" }}
              ></div>
              <div
                className="skeleton-box"
                style={{ height: "18px", width: "25%" }}
              ></div>
            </div>
            <div className="skeleton-box" style={{ height: "38px" }}></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonGrid;
