import React, { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

    const [report, setReport] = useState({
        totalBusinesses: 0,
        totalProducts: 0,
        totalCustomers: 0,
        totalOrders: 0,
        totalInventory: 0,
        totalRevenue: 0
    });

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = () => {

        api.get("/reports")
            .then((res) => {
                setReport(res.data);
            })
            .catch((err) => console.log(err));

    };

    return (

        <div className="container-fluid">

            <h2 className="mb-4 fw-bold">
                Dashboard
            </h2>

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card bg-primary text-white shadow">
                        <div className="card-body">
                            <h5>Total Products</h5>
                            <h2>{report.totalProducts}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card bg-success text-white shadow">
                        <div className="card-body">
                            <h5>Total Customers</h5>
                            <h2>{report.totalCustomers}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card bg-warning text-dark shadow">
                        <div className="card-body">
                            <h5>Total Orders</h5>
                            <h2>{report.totalOrders}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card bg-danger text-white shadow">
                        <div className="card-body">
                            <h5>Total Inventory</h5>
                            <h2>{report.totalInventory}</h2>
                        </div>
                    </div>
                </div>

            </div>

            <div className="row">

                <div className="col-md-6 mb-3">
                    <div className="card bg-dark text-white shadow">
                        <div className="card-body">
                            <h5>Total Businesses</h5>
                            <h2>{report.totalBusinesses}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 mb-3">
                    <div className="card bg-info text-white shadow">
                        <div className="card-body">
                            <h5>Total Revenue</h5>
                            <h2>₹ {report.totalRevenue || 0}</h2>
                        </div>
                    </div>
                </div>

            </div>

        </div>

    );
}

export default Dashboard;

