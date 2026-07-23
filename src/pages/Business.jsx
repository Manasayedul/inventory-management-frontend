import { useEffect, useState } from "react";
import axios from "axios";
import AddBusiness from "../components/AddBusiness";

function Business() {

    const [businesses, setBusinesses] = useState([]);

    useEffect(() => {
        loadBusinesses();
    }, []);

    const loadBusinesses = () => {
        axios.get("http://localhost:8081/business")
            .then((res) => {
                setBusinesses(res.data);
            })
            .catch((err) => console.log(err));
    };

    const deleteBusiness = (id) => {
        axios.delete(`http://localhost:8081/business/${id}`)
            .then(() => {
                loadBusinesses();
            })
            .catch((err) => console.log(err));
    };

    return (
        <div className="container mt-4">

            <h2>Business Management</h2>

            <AddBusiness refresh={loadBusinesses} />

            <table className="table table-bordered mt-4">

                <thead>

                    <tr>
                        <th>ID</th>
                        <th>Business Name</th>
                        <th>Owner</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {businesses.map((business) => (

                        <tr key={business.businessId}>

                            <td>{business.businessId}</td>
                            <td>{business.businessName}</td>
                            <td>{business.ownerName}</td>
                            <td>{business.email}</td>
                            <td>{business.phone}</td>
                            <td>{business.address}</td>

                            <td>

                                <button
                                    className="btn btn-danger"
                                    onClick={() => deleteBusiness(business.businessId)}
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

export default Business;