import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Home() {

    const [products, setProducts] = useState([]);

    const navigate = useNavigate();

    const { cart, addToCart } = useContext(CartContext);

    useEffect(() => {

        axios
            .get("http://localhost:8080/api/products")
            .then((res) => {
                setProducts(res.data);
            })
            .catch((err) => {
                console.log(err);
            });

    }, []);

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <div className="flex justify-between items-center mb-10">

                <h1 className="text-4xl font-bold">
                    E-Commerce Store
                </h1>

                <button
                    onClick={() => navigate("/cart")}
                    className="bg-black text-white px-5 py-2 rounded-xl"
                >
                    Cart ({cart.length})
                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {products.map((product) => (

                    <div
                        key={product.id}
                        className="bg-white rounded-2xl shadow-lg p-5"
                    >

                        <img
                            src={
                                product.imageUrl ||
                                "https://via.placeholder.com/300"
                            }
                            alt={product.name}
                            className="w-full h-64 object-cover rounded-xl"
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
                            onClick={() => addToCart(product)}
                            className="mt-4 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800"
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