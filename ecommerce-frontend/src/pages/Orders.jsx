import { useEffect, useState } from "react";

import API from "../api";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const res = await API.get(
                "/api/orders/my-orders"
            );

            setOrders(res.data);

        } catch (err) {

            console.log(err);
        }
    };

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold mb-8">
                My Orders
            </h1>

            <div className="space-y-6">

                {orders.map((order) => (

                    <div
                        key={order.id}
                        className="bg-white p-6 rounded-xl shadow-md"
                    >

                        <h2 className="text-2xl font-bold">
                            {order.productName}
                        </h2>

                        <p className="mt-2">
                            Quantity: {order.quantity}
                        </p>

                        <p className="mt-2 text-green-600 font-bold">
                            ₹{order.totalPrice}
                        </p>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Orders;