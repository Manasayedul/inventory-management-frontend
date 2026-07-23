import React, { useEffect, useState } from "react";
import api from "../services/api";

function AddInventory({ fetchInventory }) {

    const [products, setProducts] = useState([]);

    const [inventory, setInventory] = useState({
        product: {
            productId: ""
        },
        quantity: "",
        reorderLevel: ""
    });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = () => {
        api.get("/product")
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => console.log(err));
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "productId") {

            setInventory({
                ...inventory,
                product: {
                    productId: Number(value)
                }
            });

        } else {

            setInventory({
                ...inventory,
                [name]: value
            });

        }

    };

    const saveInventory = (e) => {

        e.preventDefault();

        api.post("/inventory", inventory)
            .then(() => {

                alert("Inventory Added Successfully");

                setInventory({
                    product: {
                        productId: ""
                    },
                    quantity: "",
                    reorderLevel: ""
                });

                fetchInventory();

            })
            .catch((err) => {
                console.log(err.response?.data);
                console.log(err);
            });

    };

    return (

        <div className="card mb-4">

            <div className="card-header bg-primary text-white">
                Add Inventory
            </div>

            <div className="card-body">

                <form onSubmit={saveInventory}>

                    <div className="row">

                        <div className="col-md-4 mb-3">

                            <select
                                className="form-select"
                                name="productId"
                                value={inventory.product.productId}
                                onChange={handleChange}
                                required
                            >

                                <option value="">Select Product</option>

                                {products.map((product) => (

                                    <option
                                        key={product.productId}
                                        value={product.productId}
                                    >
                                        {product.productName}
                                    </option>

                                ))}

                            </select>

                        </div>

                        <div className="col-md-3 mb-3">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Quantity"
                                name="quantity"
                                value={inventory.quantity}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-3 mb-3">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Reorder Level"
                                name="reorderLevel"
                                value={inventory.reorderLevel}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2">

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                            >
                                Add
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddInventory;