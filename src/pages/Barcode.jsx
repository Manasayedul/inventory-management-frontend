import React, { useEffect, useState } from "react";
import api from "../services/api";
import BarcodeDisplay from "../components/BarcodeDisplay";

function Barcode() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    api
      .get("/product")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="container-fluid">

      <h2 className="mb-4">Product Barcodes</h2>

      <div className="row">

        {products.map((product) => (
          <div className="col-md-4 mb-4" key={product.productId}>

            <div className="card shadow">

              <div className="card-body text-center">

                <BarcodeDisplay product={product} />

                <button
                  className="btn btn-primary mt-3"
                  onClick={() => window.print()}
                >
                  Print Barcode
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Barcode;