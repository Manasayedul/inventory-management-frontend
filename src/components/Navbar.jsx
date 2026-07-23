import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="#">
          NovaSphere Inventory
        </a>

        <div className="ms-auto">
          <span className="navbar-text text-white">
            Welcome, Admin
          </span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;