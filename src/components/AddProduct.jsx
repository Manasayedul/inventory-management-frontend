import React, { useState, useEffect } from "react";
import api from "../services/api";

function AddProduct({
  fetchProducts,
  editingProduct,
  setEditingProduct,
}) {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(false);

  const [product, setProduct] = useState({
    productId: "",
    productName: "",
    category: "",
    price: "",
    barcode: "",
    business: {
      businessId: "",
    },
  });

  // Load Businesses
  useEffect(() => {
    loadBusinesses();
  }, []);

  // Load Product for Edit
  useEffect(() => {
    if (editingProduct) {
      setProduct({
        productId: editingProduct.productId,
        productName: editingProduct.productName,
        category: editingProduct.category,
        price: editingProduct.price,
        barcode: editingProduct.barcode,
        business: {
          businessId: editingProduct.business?.businessId || "",
        },
      });
    }
  }, [editingProduct]);

  // Fetch Businesses
  const loadBusinesses = () => {
    api
      .get("/business")
      .then((res) => {
        setBusinesses(res.data);
      })
      .catch((err) => console.log(err));
  };

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "businessId") {
      setProduct({
        ...product,
        business: {
          businessId: Number(value),
        },
      });
    } else {
      setProduct({
        ...product,
        [name]: value,
      });
    }
  };

  // Clear Form
  const clearForm = () => {
    setProduct({
      productId: "",
      productName: "",
      category: "",
      price: "",
      barcode: "",
      business: {
        businessId: "",
      },
    });

    setEditingProduct(null);
  };

  // Save / Update Product
  const saveProduct = async (e) => {
    e.preventDefault();
     console.count("saveProduct called");
  console.trace("saveProduct");

    if (loading) return;

    setLoading(true);

    try {
      // UPDATE
      if (product.productId) {
        await api.put(`/product/${product.productId}`, product);

        alert("Product Updated Successfully");

        clearForm();

        fetchProducts();

        return;
      }

      // ADD
      const productData = {
        productName: product.productName,
        category: product.category,
        price: Number(product.price),
        barcode: "PRD" + Date.now(),
        business: {
          businessId: Number(product.business.businessId),
        },
      };

      console.log("POST API CALLED");
      console.log(productData);

      await api.post("/product", productData);

      alert("Product Added Successfully");

      clearForm();

      fetchProducts();
    } catch (err) {
      console.log(err);

      alert("Save Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          {product.productId ? "Update Product" : "Add Product"}
        </h5>
      </div>

      <div className="card-body">
        <form onSubmit={saveProduct}>
          <div className="row">

            <div className="col-md-4 mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                name="productName"
                value={product.productName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Category</label>
              <input
                type="text"
                className="form-control"
                name="category"
                value={product.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Barcode</label>
              <input
                type="text"
                className="form-control"
                value={
                  product.productId
                    ? product.barcode
                    : "Generated Automatically"
                }
                disabled
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                className="form-control"
                name="price"
                value={product.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Business</label>

              <select
                className="form-select"
                name="businessId"
                value={product.business.businessId}
                onChange={handleChange}
                required
              >
                <option value="">Select Business</option>

                {businesses.map((business) => (
                  <option
                    key={business.businessId}
                    value={business.businessId}
                  >
                    {business.businessName}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4 d-flex align-items-end">
              <button
                type="submit"
                disabled={loading}
                className={`btn w-100 ${
                  product.productId ? "btn-warning" : "btn-success"
                }`}
              >
                {loading
                  ? "Saving..."
                  : product.productId
                  ? "Update Product"
                  : "Add Product"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;