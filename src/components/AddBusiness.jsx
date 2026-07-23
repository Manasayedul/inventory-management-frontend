import { useState } from "react";
import axios from "axios";

function AddBusiness({ refresh }) {

    const [business, setBusiness] = useState({

        businessName: "",
        ownerName: "",
        email: "",
        phone: "",
        address: ""

    });

    const handleChange = (e) => {

        setBusiness({

            ...business,
            [e.target.name]: e.target.value

        });

    };

    const saveBusiness = () => {

        axios.post("http://localhost:8081/business", business)
            .then(() => {

                alert("Business Added Successfully");

                setBusiness({

                    businessName: "",
                    ownerName: "",
                    email: "",
                    phone: "",
                    address: ""

                });

                refresh();

            })
            .catch((err) => console.log(err));

    };

    return (

        <div className="card p-3">

            <h4>Add Business</h4>

            <input
                className="form-control mb-2"
                placeholder="Business Name"
                name="businessName"
                value={business.businessName}
                onChange={handleChange}
            />

            <input
                className="form-control mb-2"
                placeholder="Owner Name"
                name="ownerName"
                value={business.ownerName}
                onChange={handleChange}
            />

            <input
                className="form-control mb-2"
                placeholder="Email"
                name="email"
                value={business.email}
                onChange={handleChange}
            />

            <input
                className="form-control mb-2"
                placeholder="Phone"
                name="phone"
                value={business.phone}
                onChange={handleChange}
            />

            <textarea
                className="form-control mb-2"
                placeholder="Address"
                name="address"
                value={business.address}
                onChange={handleChange}
            />

            <button
                className="btn btn-primary"
                onClick={saveBusiness}
            >
                Save Business
            </button>

        </div>

    );

}

export default AddBusiness;