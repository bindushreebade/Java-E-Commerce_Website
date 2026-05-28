import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async () => {

        try {

            await API.post(

                "/api/auth/register",

                formData
            );

            alert("Registration Successful");

            navigate("/home");

        } catch {

            alert("User already exists");
        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow-lg w-96">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Register
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-lg mb-4"
                />

                <button
                    onClick={handleRegister}
                    className="w-full bg-black text-white py-3 rounded-lg"
                >
                    Register
                </button>

            </div>

        </div>
    );
}

export default Register;