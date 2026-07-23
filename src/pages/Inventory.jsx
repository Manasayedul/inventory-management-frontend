import React, { useEffect, useState } from "react";
import api from "../services/api";
import AddInventory from "../components/AddInventory";

function Inventory() {

    const [inventory, setInventory] = useState([]);

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = () => {
        api.get("/inventory")
            .then((response) => {
                setInventory(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };

    return (
        <div>

            {/* Add Inventory Form */}
            <AddInventory fetchInventory={fetchInventory} />

            <h2 className="mb-4">Inventory Management</h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Reorder Level</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>

                    {inventory.map((item) => (

                        <tr key={item.inventoryId}>

                            <td>{item.inventoryId}</td>
                            <td>{item.product?.productName}</td>
                            <td>{item.product?.category}</td>
                            <td>{item.quantity}</td>
                            <td>{item.reorderLevel}</td>

                            <td>
                                <span
                                    className={`badge ${
                                        item.status === "In Stock"
                                            ? "bg-success"
                                            : item.status === "Low Stock"
                                            ? "bg-warning text-dark"
                                            : "bg-danger"
                                    }`}
                                >
                                    {item.status}
                                </span>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Inventory;