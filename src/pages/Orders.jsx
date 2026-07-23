import React, { useEffect, useState } from "react";
import api from "../services/api";
import AddOrder from "../components/AddOrder";

function Order() {

    const [orders, setOrders] = useState([]);
    const [editingOrder, setEditingOrder] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = () => {
        api.get("/order")
            .then((res) => {
                setOrders(res.data);
            })
            .catch((err) => console.log(err));
    };

    const editOrder = (order) => {
        setEditingOrder(order);
    };

    const deleteOrder = (id) => {

        if (window.confirm("Are you sure you want to delete this order?")) {

            api.delete(`/order/${id}`)
                .then(() => {
                    alert("Order Deleted Successfully");
                    fetchOrders();
                })
                .catch((err) => console.log(err));

        }

    };

    return (

        <div className="container-fluid">

            <AddOrder
                fetchOrders={fetchOrders}
                editingOrder={editingOrder}
            />

            <div className="card">

                <div className="card-header bg-dark text-white">
                    Order List
                </div>

                <div className="card-body">

                    <table className="table table-bordered table-hover">

                        <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Customer</th>
                                <th>Business</th>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th width="180">Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                orders.map((order) => (

                                    <tr key={order.orderId}>

                                        <td>{order.orderId}</td>
                                        <td>{order.customer?.customerName}</td>
                                        <td>{order.business?.businessName}</td>
                                        <td>{order.product?.productName}</td>
                                        <td>{order.quantity}</td>
                                        <td>₹ {order.totalAmount}</td>
                                        <td>{order.orderStatus}</td>
                                        <td>{order.orderDate}</td>

                                        <td>

                                            <button
                                                className="btn btn-warning btn-sm me-2"
                                                onClick={() => editOrder(order)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => deleteOrder(order.orderId)}
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Order;