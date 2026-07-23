import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h4 className="text-center mb-4 fw-bold">
        NovaSphere
      </h4>

      <ul className="nav flex-column">

        <li className="nav-item mb-3">
          <Link to="/" className="nav-link text-white">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/business" className="nav-link text-white">
            <i className="bi bi-building me-2"></i>
            Business
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/products" className="nav-link text-white">
            <i className="bi bi-box-seam me-2"></i>
            Products
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/inventory" className="nav-link text-white">
            <i className="bi bi-boxes me-2"></i>
            Inventory
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/customers" className="nav-link text-white">
            <i className="bi bi-people me-2"></i>
            Customers
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/orders" className="nav-link text-white">
            <i className="bi bi-cart-check me-2"></i>
            Orders
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/reports" className="nav-link text-white">
            <i className="bi bi-bar-chart-line me-2"></i>
            Reports
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link to="/barcode" className="nav-link text-white">
            <i className="bi bi-upc-scan me-2"></i>
            Barcode
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;