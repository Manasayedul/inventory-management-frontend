import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Business from "./pages/Business";
import Product from "./pages/Product";
import Inventory from "./pages/Inventory";
import Customer from "./pages/Customer";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import Barcode from "./pages/Barcode";

function App() {
  return (
    <Routes>

      {/* Login Page */}
      <Route path="/" element={<Login />} />

      {/* Register Page */}
      <Route path="/register" element={<Register />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Dashboard />
              </div>
            </div>
          </>
        }
      />

      {/* Business */}
      <Route
        path="/business"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Business />
              </div>
            </div>
          </>
        }
      />

      {/* Products */}
      <Route
        path="/products"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Product />
              </div>
            </div>
          </>
        }
      />

      {/* Inventory */}
      <Route
        path="/inventory"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Inventory />
              </div>
            </div>
          </>
        }
      />

      {/* Customers */}
      <Route
        path="/customers"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Customer />
              </div>
            </div>
          </>
        }
      />

      {/* Orders */}
      <Route
        path="/orders"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Orders />
              </div>
            </div>
          </>
        }
      />

      {/* Reports */}
      <Route
        path="/reports"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Reports />
              </div>
            </div>
          </>
        }
      />

      {/* Barcode */}
      <Route
        path="/barcode"
        element={
          <>
            <Navbar />

            <div className="d-flex">
              <Sidebar />

              <div className="container-fluid p-4">
                <Barcode />
              </div>
            </div>
          </>
        }
      />

    </Routes>
  );
}

export default App;