import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../api";

function Home() {

    const [products, setProducts] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const res = await API.get(
                "/api/products"
            );

            setProducts(res.data);

        } catch (err) {

            console.log(err);
        }
    };

    const addToCart = async (productId) => {

        try {

            await API.post(
                `/api/cart/${productId}`
            );

            alert("Added To Cart");

        } catch (err) {

            console.log(err);

            alert("Please Login First");
        }
    };

    const logout = () => {

        localStorage.removeItem("token");

        alert("Logged Out");

        navigate("/login");
    };

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <div className="flex justify-between items-center mb-10">

                <h1 className="text-4xl font-bold">
                    E-Commerce Store
                </h1>

                <div className="flex gap-4">

                    <button

                        onClick={() => navigate("/cart")}

                        className="bg-black text-white px-5 py-2 rounded-lg"
                    >
                        Cart
                    </button>

                    <button

                        onClick={() => navigate("/admin")}

                        className="bg-blue-500 text-white px-5 py-2 rounded-lg"
                    >
                        Admin
                    </button>

                    <button

                        onClick={logout}

                        className="bg-red-500 text-white px-5 py-2 rounded-lg"
                    >
                        Logout
                    </button>
                    <button

                        onClick={() => navigate("/orders")}

                        className="bg-green-500 text-white px-5 py-2 rounded-lg"
                    >
                        Orders
                    </button>

                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {products.map((product) => (

                    <div
                        key={product.id}
                        className="bg-white rounded-2xl shadow-lg p-5"
                    >

                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-72 object-cover rounded-xl"
                        />

                        <h2 className="text-2xl font-semibold mt-4">
                            {product.name}
                        </h2>

                        <p className="text-gray-600 mt-2">
                            {product.description}
                        </p>

                        <h3 className="text-2xl font-bold mt-4 text-green-600">
                            ₹{product.price}
                        </h3>

                        <p className="mt-2">
                            Stock: {product.quantity}
                        </p>

                        <button

                            onClick={() =>
                                addToCart(product.id)
                            }

                            className="mt-4 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800"
                        >
                            Add To Cart
                        </button>


                    </div>
                ))}

            </div>

        </div>
    );
}

export default Home;