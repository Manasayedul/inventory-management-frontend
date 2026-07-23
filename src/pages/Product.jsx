import React, { useEffect, useState } from "react";
import api from "../services/api";
import AddProduct from "../components/AddProduct";
import BarcodeDisplay from "../components/BarcodeDisplay";
function Product() {

    const [products, setProducts] = useState([]);
    const [editingProduct, setEditingProduct] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    // Fetch Products
    const fetchProducts = () => {
        api.get("/product")
            .then((response) => {
                setProducts(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    // Delete Product
    const deleteProduct = (id) => {

        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        api.delete(`/product/${id}`)
            .then(() => {
                alert("Product Deleted Successfully");
                fetchProducts();
            })
            .catch((error) => {
                console.error(error);
            });
    };

    // Edit Product
    const editProduct = (product) => {
        setEditingProduct(product);
    };

    // Print Barcode
    const printBarcode = (id) => {

        const printContents = document.getElementById(`barcode-${id}`).innerHTML;

        const printWindow = window.open("", "", "width=700,height=700");

        printWindow.document.write(`
            <html>
            <head>
                <title>Print Barcode</title>

                <style>

                    body{
                        font-family:Arial;
                        text-align:center;
                        padding:20px;
                    }

                    h5{
                        margin-bottom:10px;
                    }

                    p{
                        margin:5px;
                    }

                </style>

            </head>

            <body>

                ${printContents}

            </body>

            </html>
        `);

        printWindow.document.close();

        printWindow.focus();

        printWindow.print();

        printWindow.close();

    };

    return (

        <div>

            <AddProduct
                fetchProducts={fetchProducts}
                editingProduct={editingProduct}
                setEditingProduct={setEditingProduct}
            />

            <h2 className="mb-4">Products</h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>

                        <th>Product Name</th>

                        <th>Category</th>

                        <th>Barcode</th>

                        <th>Price</th>

                        <th>Business</th>

                        <th>Print</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {products.map((product) => (

                        <tr key={product.productId}>

                            <td>{product.productId}</td>

                            <td>{product.productName}</td>

                            <td>{product.category}</td>

                            <td>

                                <BarcodeDisplay product={product} />

                            </td>

                            <td>₹{product.price}</td>

                            <td>{product.business?.businessName}</td>

                            <td>

                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => printBarcode(product.productId)}
                                >
                                    Print Barcode
                                </button>

                            </td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => editProduct(product)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteProduct(product.productId)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );
}

export default Product;