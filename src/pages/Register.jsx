import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [registerData, setRegisterData] = useState({
    businessName: "",
    ownerName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {

      const request = {
        businessName: registerData.businessName,
        ownerName: registerData.ownerName,
        fullName: registerData.ownerName,
        email: registerData.email,
        password: registerData.password,
        phone: registerData.phone,
        address: registerData.address,
      };

      await api.post("/user/register", request);

      alert("Registration Successful");

      navigate("/");

    } catch (error) {

      console.log(error);

      if (error.response && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert("Registration Failed");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow p-4"
        style={{ width: "500px", borderRadius: "15px" }}
      >
        <h2 className="text-center text-success mb-4">
          Register Business
        </h2>

        <form onSubmit={handleRegister}>

          <div className="mb-3">
            <label className="form-label">Business Name</label>

            <input
              type="text"
              name="businessName"
              className="form-control"
              value={registerData.businessName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Owner Name</label>

            <input
              type="text"
              name="ownerName"
              className="form-control"
              value={registerData.ownerName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>

            <input
              type="email"
              name="email"
              className="form-control"
              value={registerData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>

            <input
              type="password"
              name="password"
              className="form-control"
              value={registerData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>

            <input
              type="text"
              name="phone"
              className="form-control"
              value={registerData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Address</label>

            <textarea
              name="address"
              className="form-control"
              rows="3"
              value={registerData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register Business"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default Register;