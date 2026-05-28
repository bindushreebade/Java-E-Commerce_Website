import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async () => {

        try {

            const res = await API.post(

                "/api/auth/login",

                formData
            );

            localStorage.setItem(
                "token",
                res.data
            );

            alert("Login Successful");

            navigate("/home");

        } catch {

            alert("Invalid Credentials");
        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow-lg w-96">

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Login
                </h1>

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
                    onClick={handleLogin}
                    className="w-full bg-black text-white py-3 rounded-lg"
                >
                    Login
                </button>

            </div>

        </div>
    );
}

export default Login;