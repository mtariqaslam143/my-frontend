import Footer from "../Component/Footer";
import Header from "../Component/Header";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Addtocart() {
  const location = useLocation();
  const product = location.state;

  const [num, setnum] = useState(1);

  function incremant() {
    setnum(num + 1);
  }

  function decremant() {
    if (num > 1) {
      setnum(num - 1);
    }
  }

  // Price calculation logic
  const unitPrice = product ? Number(product.price.toString().replace(",", "")) : 0;
  const totalPrice = unitPrice * num;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

        {product ? (
          <>
            <div className="bg-gray-800 p-5 rounded-2xl flex justify-between items-center">
              {/* Left Side */}
              <div className="flex gap-4 items-center">
                <img src={product.img} className="w-24 rounded-xl" alt={product.name} />
                <div>
                  <h2 className="font-semibold">{product.name}</h2>
                  <p className="text-gray-400 text-sm">Rs. {product.price}</p>
                </div>
              </div>

              {/* Quantity Control */}
              <div className="flex gap-3 items-center">
                <button onClick={decremant} className="bg-gray-700 px-3 py-1 rounded hover:bg-gray-600">-</button>
                <span>{num}</span>
                <button onClick={incremant} className="bg-gray-700 px-3 py-1 rounded hover:bg-gray-600">+</button>
              </div>

              {/* Dynamic Price Display */}
              <h2 className="font-bold text-lg">Rs. {totalPrice}</h2>
            </div>

            {/* Total Summary */}
            <div className="mt-8 border-t border-gray-700 pt-4 flex justify-between items-center">
              <h2 className="text-lg">Total</h2>
              <h2 className="font-bold text-xl">Rs. {totalPrice}</h2>
            </div>

            {/* Checkout Button - Yahan hum state mein quantity aur total price bhi bhej rahe hain */}
            <div className="mt-6 flex justify-end">
              <Link 
                to="/checkout" 
                state={{ 
                  ...product, 
                  quantity: num, 
                  finalPrice: totalPrice 
                }}
              >
                <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold">
                  Checkout
                </button>
              </Link>
            </div>
          </>
        ) : (
          <p className="text-center text-xl mt-10 text-gray-400">No product selected</p>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Addtocart;