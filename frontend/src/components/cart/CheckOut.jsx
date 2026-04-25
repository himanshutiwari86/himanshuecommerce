import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PayPalButton from "./paypalbutton";
import { useDispatch, useSelector } from "react-redux";
import { createCheckout } from "../../redux/slices/checkoutSlice";
import axios from "axios";
import clearCart from "../../redux/slices/cartSlice"

const CheckOut = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, loading, error } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [checkoutId, setCheckoutId] = useState(null);
  const [shippingAddress, setShippingAddress] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });

  useEffect(() => {
    if (!cart || !cart.products || cart.products.length === 0) {
      navigate("/");
    }
  }, [cart, navigate]);

  // Create order
  const handleCreateCheckout = async (e) => {
    e.preventDefault();
    if (cart && cart.products.length > 0) {
      try {
        const res = await dispatch(
          createCheckout({
            checkoutItems: cart.products,
            shippingAddress,
            paymentMethod: "paypal", // default
            totalPrice: cart.totalPrice,
          })
        );

        console.log("Checkout response:", res.payload);

        if (res.payload && res.payload._id) {
          setCheckoutId(res.payload._id);
        } else {
          alert("Failed to create order");
        }
      } catch (err) {
        console.error(err);
        alert("Failed to create order");
      }
    }
  };

  // PayPal payment
  const handlePaymentSuccess = async (details) => {
    try {
      if (!checkoutId) return alert("Order not initialized");

      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/${checkoutId}/pay`,
        details,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );

      navigate("/order-confirmation");
    } catch (error) {
      console.error(error);
      alert("Payment failed");
    }
  };

  // Cash on Delivery
  const handleCODPayment = async () => {
    try {
      if (!checkoutId) return alert("Order not initialized");

      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/${checkoutId}/cod`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        }
      );
       
      navigate("/order-confirmation");
      

    } catch (error) {
      console.error(error);
      alert("Failed to process COD payment");
    }
  };

  if (loading) return <p>Loading cart...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!cart || !cart.products || cart.products.length === 0)
    return <p>Your cart is empty</p>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter">
      {/* Left Section */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-2xl uppercase mb-6">Checkout</h2>
        <form onSubmit={handleCreateCheckout}>
          {/* Contact */}
          <h3 className="text-lg mb-4">Contact details</h3>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              value={user?.email || ""}
              className="w-full p-2 border rounded"
              disabled
            />
          </div>

          {/* Delivery */}
          <h3 className="text-lg mb-4">Delivery</h3>
          <div className="mb-4 grid grid-cols-2 gap-4">
            <input
              className="w-full p-2 border rounded"
              type="text"
              placeholder="First Name"
              value={shippingAddress.firstName}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  firstName: e.target.value,
                })
              }
            />
            <input
              className="w-full p-2 border rounded"
              type="text"
              placeholder="Last Name"
              value={shippingAddress.lastName}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  lastName: e.target.value,
                })
              }
            />
          </div>

          <input
            className="w-full p-2 border rounded mb-4"
            type="text"
            placeholder="Address"
            value={shippingAddress.address}
            onChange={(e) =>
              setShippingAddress({ ...shippingAddress, address: e.target.value })
            }
          />

          <div className="mb-4 grid grid-cols-2 gap-4">
            <input
              className="w-full p-2 border rounded"
              type="text"
              placeholder="City"
              value={shippingAddress.city}
              onChange={(e) =>
                setShippingAddress({ ...shippingAddress, city: e.target.value })
              }
            />
            <input
              className="w-full p-2 border rounded"
              type="text"
              placeholder="Postal Code"
              value={shippingAddress.postalCode}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  postalCode: e.target.value,
                })
              }
            />
          </div>

          <input
            className="w-full p-2 border rounded mb-4"
            type="text"
            placeholder="Country"
            value={shippingAddress.country}
            onChange={(e) =>
              setShippingAddress({ ...shippingAddress, country: e.target.value })
            }
          />
          <input
            className="w-full p-2 border rounded mb-4"
            type="text"
            placeholder="Phone"
            value={shippingAddress.phone}
            onChange={(e) =>
              setShippingAddress({ ...shippingAddress, phone: e.target.value })
            }
          />

          {/* Payment Section */}
          {!checkoutId ? (
            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded"
            >
              Continue to Payment
            </button>
          ) : (
            <div>
              <h3 className="text-lg mb-4">Choose Payment Method</h3>
              <div className="mb-4">
                <PayPalButton
                  amount={cart.totalPrice}
                  onSuccess={handlePaymentSuccess}
                  onError={() => alert("Payment failed")}
                />
              </div>
              <button
                type="button"
                onClick={handleCODPayment}
                className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700"
              >
                Cash on Delivery
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Right Section */}
      <div className="bg-gray-50 p-6 rounded-b-lg">
        <h3 className="text-lg mb-4">Order Summary</h3>
        {cart.products.map((product, i) => (
          <div key={i} className="flex justify-between mb-2">
            <div>
              <p>{product.name}</p>
              <p className="text-gray-500">Size: {product.size}, Color: {product.color}</p>
            </div>
            <p>${product.price?.toLocaleString()}</p>
          </div>
        ))}
        <div className="flex justify-between mt-4 border-t pt-2">
          <p>Total</p>
          <p>${cart.totalPrice?.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
