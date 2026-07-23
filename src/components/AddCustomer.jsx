import React, { useEffect, useState } from "react";
import api from "../services/api";

function AddCustomer({ fetchCustomers, editingCustomer }) {

    const [businesses, setBusinesses] = useState([]);

    const [customer, setCustomer] = useState({
        customerId: "",
        customerName: "",
        email: "",
        phone: "",
        address: "",
        business: {
            businessId: ""
        }
    });

    useEffect(() => {
        loadBusinesses();
    }, []);

    useEffect(() => {
        if (editingCustomer) {
            setCustomer({
                customerId: editingCustomer.customerId,
                customerName: editingCustomer.customerName,
                email: editingCustomer.email,
                phone: editingCustomer.phone,
                address: editingCustomer.address,
                business: {
                    businessId: editingCustomer.business?.businessId || ""
                }
            });
        }
    }, [editingCustomer]);

    const loadBusinesses = () => {
        api.get("/business")
            .then((res) => {
                setBusinesses(res.data);
            })
            .catch((err) => console.log(err));
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "businessId") {

            setCustomer({
                ...customer,
                business: {
                    businessId: Number(value)
                }
            });

        } else {

            setCustomer({
                ...customer,
                [name]: value
            });

        }

    };

    const clearForm = () => {

        setCustomer({
            customerId: "",
            customerName: "",
            email: "",
            phone: "",
            address: "",
            business: {
                businessId: ""
            }
        });

    };

    const saveCustomer = (e) => {

        e.preventDefault();

        const payload = {
            customerName: customer.customerName,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            business: {
                businessId: Number(customer.business.businessId)
            }
        };

        console.log("Sending Payload:");
        console.log(JSON.stringify(payload, null, 2));

        if (customer.customerId !== "") {

            api.put(`/customer/${customer.customerId}`, {
                customerId: customer.customerId,
                ...payload
            })
                .then(() => {

                    alert("Customer Updated Successfully");

                    clearForm();

                    fetchCustomers();

                })
                .catch((err) => {

                    console.log(err.response?.data);
                    console.log(err);

                    alert("Failed to Update Customer");

                });

        } else {

            api.post("/customer", payload)
                .then(() => {

                    alert("Customer Added Successfully");

                    clearForm();

                    fetchCustomers();

                })
                .catch((err) => {

                    console.log(err.response?.data);
                    console.log(err);

                    alert("Failed to Add Customer");

                });

        }

    };

    return (

        <div className="card mb-4">

            <div className="card-header bg-primary text-white">
                {customer.customerId ? "Update Customer" : "Add Customer"}
            </div>

            <div className="card-body">

                <form onSubmit={saveCustomer}>

                    <div className="row">

                        <div className="col-md-3 mb-3">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Customer Name"
                                name="customerName"
                                value={customer.customerName}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-3 mb-3">

                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                name="email"
                                value={customer.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2 mb-3">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Phone"
                                name="phone"
                                value={customer.phone}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2 mb-3">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Address"
                                name="address"
                                value={customer.address}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-2 mb-3">

                            <select
                                className="form-select"
                                name="businessId"
                                value={customer.business.businessId}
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

                    </div>

                    <div className="row">

                        <div className="col-md-2">

                            <button
                                type="submit"
                                className="btn btn-success w-100"
                            >
                                {customer.customerId ? "Update Customer" : "Add Customer"}
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AddCustomer;