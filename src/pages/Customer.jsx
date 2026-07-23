import React, { useEffect, useState } from "react";
import api from "../services/api";
import AddCustomer from "../components/AddCustomer";

function Customer() {

    const [customers, setCustomers] = useState([]);
    const [editingCustomer, setEditingCustomer] = useState(null);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = () => {
        api.get("/customer")
            .then((res) => {
                setCustomers(res.data);
            })
            .catch((err) => console.log(err));
    };

    const editCustomer = (customer) => {
        setEditingCustomer(customer);
    };

    const deleteCustomer = (id) => {

        if (window.confirm("Are you sure you want to delete this customer?")) {

            api.delete(`/customer/${id}`)
                .then(() => {
                    alert("Customer Deleted Successfully");
                    fetchCustomers();
                })
                .catch((err) => console.log(err));

        }

    };

    return (

        <div className="container-fluid">

            <AddCustomer
                fetchCustomers={fetchCustomers}
                editingCustomer={editingCustomer}
            />

            <div className="card">

                <div className="card-header bg-dark text-white">
                    Customer List
                </div>

                <div className="card-body">

                    <table className="table table-bordered table-hover">

                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Address</th>
                                <th>Business</th>
                                <th width="180">Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {customers.map((customer) => (

                                <tr key={customer.customerId}>

                                    <td>{customer.customerId}</td>
                                    <td>{customer.customerName}</td>
                                    <td>{customer.email}</td>
                                    <td>{customer.phone}</td>
                                    <td>{customer.address}</td>
                                    <td>{customer.business?.businessName}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => editCustomer(customer)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteCustomer(customer.customerId)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Customer;