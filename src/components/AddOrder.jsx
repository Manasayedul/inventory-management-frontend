import React, { useEffect, useState } from "react";
import api from "../services/api";

function AddOrder({ fetchOrders, editingOrder }) {

    const [customers, setCustomers] = useState([]);
    const [businesses, setBusinesses] = useState([]);
    const [products, setProducts] = useState([]);

    const [order, setOrder] = useState({
        orderId: "",
        orderDate: "",
        quantity: "",
        totalAmount: "",
        orderStatus: "",
        customer: {
            customerId: ""
        },
        business: {
            businessId: ""
        },
        product: {
            productId: ""
        }
    });

    useEffect(() => {
        loadCustomers();
        loadBusinesses();
        loadProducts();
    }, []);

    useEffect(() => {
        if (editingOrder) {
            setOrder({
                orderId: editingOrder.orderId,
                orderDate: editingOrder.orderDate,
                quantity: editingOrder.quantity,
                totalAmount: editingOrder.totalAmount,
                orderStatus: editingOrder.orderStatus,
                customer: {
                    customerId: editingOrder.customer?.customerId || ""
                },
                business: {
                    businessId: editingOrder.business?.businessId || ""
                },
                product: {
                    productId: editingOrder.product?.productId || ""
                }
            });
        }
    }, [editingOrder]);

    const loadCustomers = () => {
        api.get("/customer")
            .then(res => setCustomers(res.data))
            .catch(err => console.log(err));
    };

    const loadBusinesses = () => {
        api.get("/business")
            .then(res => setBusinesses(res.data))
            .catch(err => console.log(err));
    };

    const loadProducts = () => {
        api.get("/product")
            .then(res => setProducts(res.data))
            .catch(err => console.log(err));
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "customerId") {

            setOrder({
                ...order,
                customer: {
                    customerId: Number(value)
                }
            });

        } else if (name === "businessId") {

            setOrder({
                ...order,
                business: {
                    businessId: Number(value)
                }
            });

        } else if (name === "productId") {

            setOrder({
                ...order,
                product: {
                    productId: Number(value)
                }
            });

        } else {

            setOrder({
                ...order,
                [name]: value
            });

        }

    };

    const clearForm = () => {

        setOrder({
            orderId: "",
            orderDate: "",
            quantity: "",
            totalAmount: "",
            orderStatus: "",
            customer: {
                customerId: ""
            },
            business: {
                businessId: ""
            },
            product: {
                productId: ""
            }
        });

    };

    const saveOrder = (e) => {

    e.preventDefault();

    const payload = {
        orderDate: order.orderDate,
        quantity: Number(order.quantity),
        totalAmount: Number(order.totalAmount),
        orderStatus: order.orderStatus,
        customer: {
            customerId: Number(order.customer.customerId)
        },
        business: {
            businessId: Number(order.business.businessId)
        },
        product: {
            productId: Number(order.product.productId)
        }
    };

    console.log("Order Payload:", payload);

    if (order.orderId) {

        api.put(`/order/${order.orderId}`, {
            orderId: order.orderId,
            ...payload
        })
        .then(() => {
            alert("Order Updated Successfully");
            clearForm();
            fetchOrders();
        })
        .catch((err) => {
            console.log(err.response?.data);
            console.log(err);
        });

    } else {

        api.post("/order", payload)
        .then(() => {
            alert("Order Added Successfully");
            clearForm();
            fetchOrders();
        })
        .catch((err) => {
            console.log(err.response?.data);
            console.log(err);
        });

    }

};
    return (

        <div className="card mb-4">

            <div className="card-header bg-primary text-white">
                {order.orderId ? "Update Order" : "Add Order"}
            </div>

            <div className="card-body">

                <form onSubmit={saveOrder}>

                    <div className="row">

                        <div className="col-md-2 mb-3">

                            <input
                                type="date"
                                className="form-control"
                                name="orderDate"
                                value={order.orderDate}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2 mb-3">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Quantity"
                                name="quantity"
                                value={order.quantity}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2 mb-3">

                            <input
                                type="number"
                                className="form-control"
                                placeholder="Total Amount"
                                name="totalAmount"
                                value={order.totalAmount}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2 mb-3">

                            <select
                                className="form-select"
                                name="orderStatus"
                                value={order.orderStatus}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Status</option>
                                <option value="Pending">Pending</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>

                        </div>

                        <div className="col-md-2 mb-3">

                            <select
                                className="form-select"
                                name="customerId"
                                value={order.customer.customerId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Customer</option>

                                {customers.map(customer => (
                                    <option
                                        key={customer.customerId}
                                        value={customer.customerId}
                                    >
                                        {customer.customerName}
                                    </option>
                                ))}

                            </select>

                        </div>

                        <div className="col-md-2 mb-3">

                            <select
                                className="form-select"
                                name="businessId"
                                value={order.business.businessId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Business</option>

                                {businesses.map(business => (
                                    <option
                                        key={business.businessId}
                                        value={business.businessId}
                                    >
                                        {business.businessName}
                                    </option>
                                ))}

                            </select>

                        </div>

                    </div>

                    <div className="row">

                        <div className="col-md-3 mb-3">

                            <select
                                className="form-select"
                                name="productId"
                                value={order.product.productId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Product</option>

                                {products.map(product => (
                                    <option
                                        key={product.productId}
                                        value={product.productId}
                                    >
                                        {product.productName}
                                    </option>
                                ))}

                            </select>

                        </div>

                        <div className="col-md-2">

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                            >
                                {order.orderId ? "Update Order" : "Add Order"}
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddOrder;