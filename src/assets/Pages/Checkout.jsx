import { useLocation } from "react-router-dom";
import { useState } from "react"; // State handle karne ke liye
import axios from "axios"; // Backend se baat karne ke liye

function Checkout() {
    const location = useLocation();
    const product = location.state;

    // 1. Form Data State
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone_number: "",
        address: "",
        city: ""
    });

    // 2. Input change handler
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 3. Place Order Function
    const handlePlaceOrder = async () => {
        // Validation: Check karein ke koi field khali na ho
        if (!formData.full_name || !formData.email || !formData.address) {
            alert("Please fill all required fields!");
            return;
        }

        const totalPrice = Number(product.price.replace(",", "")) + 150;

        const orderPayload = {
            full_name: formData.full_name,
            email: formData.email,
            phone_number: formData.phone_number,
            address: formData.address,
            city: formData.city,
            total_price: totalPrice
        };

        try {
            const response = await axios.post("http://127.0.0.1:8000/api/place-order", orderPayload);
            
            if (response.data.status === "success") {
                alert("Mubarak ho Muhammad Tariq! Aapka order book ho gaya hai.");
                // Aap yahan user ko kisi "Thank You" page par redirect bhi kar sakte hain
            }
        } catch (error) {
            console.error("Order error:", error);
            alert("Backend se error aaya: " + (error.response?.data?.message || "Order fail ho gaya"));
        }
    };

    return (
        <>
            <div className="min-h-screen bg-gray-100 p-6">
                <h1 className="text-3xl font-bold mb-6">Checkout</h1>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Left Side - Form */}
                    <div className="bg-white p-6 rounded-2xl shadow">
                        <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>
                        <div className="flex flex-col gap-4">
                            <input type="text" name="full_name" placeholder="Full Name" onChange={handleChange}
                                className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />

                            <input type="email" name="email" placeholder="Email" onChange={handleChange}
                                className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />

                            <input type="text" name="phone_number" placeholder="Phone Number" onChange={handleChange}
                                className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />

                            <input type="text" name="address" placeholder="Address" onChange={handleChange}
                                className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />

                            <input type="text" name="city" placeholder="City" onChange={handleChange}
                                className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400" />
                        </div>
                    </div>

                    {/* Right Side - Order Summary */}
                    {product ? (
                        <div className="bg-white p-6 rounded-2xl shadow">
                            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2">
                                <span>Product Total</span>
                                <span>Rs. {product.price}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span>Delivery Charges</span>
                                <span>Rs. 150</span>
                            </div>
                            <div className="border-t my-3"></div>
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>Rs. {Number(product.price.replace(",", "")) + 150}</span>
                            </div>

                            <button 
                                onClick={handlePlaceOrder}
                                className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-500 transition font-bold"
                            >
                                Place Order
                            </button>
                        </div>
                    ) : (
                        <p className="text-red-500 font-semibold">No product selected</p>
                    )}
                </div>
            </div>
        </>
    );
}

export default Checkout;