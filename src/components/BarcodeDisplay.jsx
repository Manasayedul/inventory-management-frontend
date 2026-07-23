import React from "react";
import Barcode from "react-barcode";

function BarcodeDisplay({ product }) {
  return (
    <div
      id={`barcode-${product.productId}`}
      style={{
        textAlign: "center",
        padding: "15px",
        background: "white",
        width: "250px",
      }}
    >
      <h5>Inventory Management</h5>

      <hr />

      <p>
        <strong>Business:</strong> {product.business?.businessName}
      </p>

      <p>
        <strong>Product:</strong> {product.productName}
      </p>

      <p>
        <strong>Category:</strong> {product.category}
      </p>

      <Barcode
        value={product.barcode}
        width={2}
        height={70}
        fontSize={16}
      />

      <p>
        <strong>Barcode:</strong> {product.barcode}
      </p>

      <p>
        <strong>Price:</strong> ₹{product.price}
      </p>

      <p>
        Printed On : {new Date().toLocaleDateString()}
      </p>
    </div>
  );
}

export default BarcodeDisplay;