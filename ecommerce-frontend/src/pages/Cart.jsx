import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

    const { cart } = useContext(CartContext);

    const totalPrice = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold mb-10">
                Shopping Cart
            </h1>

            <div className="space-y-6">

                {cart.map((item) => (

                    <div
                        key={item.id}
                        className="bg-white rounded-2xl shadow-lg p-5 flex items-center gap-6"
                    >

                        <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-40 h-40 object-cover rounded-xl"
                        />

                        <div className="flex-1">

                            <h2 className="text-2xl font-semibold">
                                {item.name}
                            </h2>

                            <p className="text-gray-600 mt-2">
                                {item.description}
                            </p>

                            <h3 className="text-2xl font-bold text-green-600 mt-3">
                                ₹{item.price}
                            </h3>

                            <p className="mt-2">
                                Quantity: {item.quantity}
                            </p>

                        </div>

                    </div>
                ))}

            </div>

            <div className="mt-10 bg-white p-6 rounded-2xl shadow-lg">

                <h2 className="text-3xl font-bold">
                    Total: ₹{totalPrice}
                </h2>

                <button
                    className="mt-5 bg-black text-white px-6 py-3 rounded-xl"
                >
                    Checkout
                </button>

            </div>

        </div>
    );
}

export default Cart;