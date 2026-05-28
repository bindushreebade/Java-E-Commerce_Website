import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {

    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        quantity: "",
        imageUrl: ""
    });

    const token = localStorage.getItem("token");

    const fetchProducts = () => {

        axios
            .get("http://localhost:8080/api/products")
            .then((res) => {
                setProducts(res.data);
            });
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };

    const addProduct = () => {

        axios.post(

            "http://localhost:8080/api/products/add",

            formData,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        )

            .then(() => {

                alert("Product Added");

                fetchProducts();

                setFormData({
                    name: "",
                    description: "",
                    price: "",
                    quantity: "",
                    imageUrl: ""
                });
            })

            .catch((err) => {
                console.log(err);
                alert("Access Denied");
            });
    };

    const deleteProduct = (id) => {

        axios.delete(

            `http://localhost:8080/api/products/${id}`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        )

            .then(() => {

                alert("Deleted");

                fetchProducts();
            })
            .catch((err) => {
                console.log(err);
                alert("Access Denied");
            });
    };

    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <h1 className="text-4xl font-bold mb-8">
                Admin Dashboard
            </h1>

            <div className="bg-white p-6 rounded-xl shadow-md mb-10">

                <h2 className="text-2xl font-semibold mb-4">
                    Add Product
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        value={formData.price}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="number"
                        name="quantity"
                        placeholder="Quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                    <input
                        type="text"
                        name="imageUrl"
                        placeholder="Image URL"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        className="border p-3 rounded-lg"
                    />

                </div>

                <button
                    onClick={addProduct}
                    className="mt-5 bg-black text-white px-6 py-3 rounded-lg"
                >
                    Add Product
                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {products.map((product) => (

                    <div
                        key={product.id}
                        className="bg-white rounded-xl shadow-md p-4"
                    >

                        <img
                            src={product.imageUrl}
                            alt={product.name}
                            className="w-full h-60 object-cover rounded-lg"
                        />

                        <h2 className="text-xl font-bold mt-4">
                            {product.name}
                        </h2>

                        <p className="text-gray-600">
                            {product.description}
                        </p>

                        <p className="font-bold mt-2">
                            ₹{product.price}
                        </p>

                        <button
                            onClick={() => deleteProduct(product.id)}
                            className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
                        >
                            Delete
                        </button>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default AdminDashboard;
