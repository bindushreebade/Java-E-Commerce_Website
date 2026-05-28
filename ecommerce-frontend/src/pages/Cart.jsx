import { useEffect, useState } from "react";

import axios from "axios";
import API from "../api";

function Cart() {

    const [cartItems, setCartItems] = useState([]);

    const token =
        localStorage.getItem("token");

    const fetchCart = () => {

        axios.get(

            "http://localhost:8080/api/cart",

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        )

            .then((res) => {

                setCartItems(res.data);
            })

            .catch((err) => {

                console.log(err);
            });
    };

    useEffect(() => {

        fetchCart();

    }, []);

    const removeItem = (id) => {

        axios.delete(

            `http://localhost:8080/api/cart/${id}`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        )

            .then(() => {

                setCartItems(

                    cartItems.filter(
                        (item) => item.id !== id
                    )
                );
            });
    };

    const updateQuantity = (id, quantity) => {

        axios.put(

            `http://localhost:8080/api/cart/${id}?quantity=${quantity}`,

            {},

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        )

            .then(() => {

                setCartItems(

                    cartItems

                        .map((item) =>

                            item.id === id

                                ? {
                                    ...item,
                                    quantity: quantity
                                }

                                : item
                        )

                        .filter(
                            (item) => item.quantity > 0
                        )
                );
            })

            .catch((err) => {

                console.log(err);
            });
    };

    const total = cartItems.reduce(

        (sum, item) =>

            sum + item.price * item.quantity,

        0
    );
    const placeOrder = async () => {

        try {

            await API.post(
                "/api/orders/cart"
            );

            alert("Order Placed Successfully");

            setCartItems([]);

        } catch (err) {

            console.log(err);

            alert("Order Failed");
        }
    };

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold mb-8">
                Cart
            </h1>

            <div className="space-y-6">

                {cartItems.map((item) => (

                    <div
                        key={item.id}
                        className="bg-white p-5 rounded-xl shadow-md flex items-center justify-between"
                    >

                        <div className="flex items-center gap-4">

                            <img
                                src={item.imageUrl}
                                alt={item.productName}
                                className="w-24 h-24 object-cover rounded-lg"
                            />

                            <div>

                                <h2 className="text-xl font-bold">
                                    {item.productName}
                                </h2>

                                <div className="flex items-center gap-3 mt-2">

                                    <button

                                        onClick={() =>

                                            updateQuantity(
                                                item.id,
                                                item.quantity - 1
                                            )
                                        }

                                        className="bg-gray-300 px-3 py-1 rounded"
                                    >
                                        -
                                    </button>

                                    <p>
                                        {item.quantity}
                                    </p>


                                    <button

                                        onClick={() =>

                                            updateQuantity(
                                                item.id,
                                                item.quantity + 1
                                            )
                                        }

                                        className="bg-gray-300 px-3 py-1 rounded"
                                    >
                                        +
                                    </button>

                                </div>

                                <p className="font-semibold mt-2">
                                    ₹{item.price}
                                </p>

                            </div>

                        </div>

                        <button

                            onClick={() => removeItem(item.id)}

                            className="bg-red-500 text-white px-4 py-2 rounded-lg"
                        >
                            Remove
                        </button>

                    </div>
                ))}

            </div>
            
            <button

                onClick={placeOrder}

                className="mt-6 bg-green-600 text-white px-6 py-3 rounded-xl"
            >
                Place Order Total: ₹{total}
            </button>

        </div>
    );
}

export default Cart;
