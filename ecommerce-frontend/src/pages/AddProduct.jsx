import { useState } from "react";
import axios from "axios";

function AddProduct() {

    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        quantity: "",
        imageUrl: ""
    });

    const handleChange = (e) => {

        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await axios.post(
                "http://localhost:8080/api/products",
                product
            );

            alert("Product Added Successfully");

            setProduct({
                name: "",
                description: "",
                price: "",
                quantity: "",
                imageUrl: ""
            });

        } catch (error) {
            console.log(error);
        }
    };

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-lg w-[400px]"
            >

                <h1 className="text-3xl font-bold mb-6 text-center">
                    Add Product
                </h1>

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={product.name}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={product.description}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={product.price}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={product.quantity}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <input
                    type="text"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={product.imageUrl}
                    onChange={handleChange}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <button
                    type="submit"
                    className="w-full bg-black text-white py-3 rounded-xl"
                >
                    Add Product
                </button>

            </form>

        </div>
    );
}

export default AddProduct;