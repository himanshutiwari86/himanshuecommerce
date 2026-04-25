import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMyOrders } from "../redux/slices/orderSlice";
import { useNavigate } from "react-router-dom";

const OrderConfirmation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(getMyOrders());
  }, [dispatch]);

  if (loading) return <p className="text-center mt-6">Loading your orders...</p>;
  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;

  if (!orders || orders.length === 0) {
    return (
      <div className="text-center mt-6">
        <p>No orders found.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Go Shopping
        </button>
      </div>
    );
  }

  const latestOrder = orders[0]; // ✅ Most recent order

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">🎉 Order Confirmed!</h1>

      {/* Order Summary */}
      <div className="border p-4 rounded-lg shadow-md space-y-2">
        <p>
          <strong>Order ID:</strong> {latestOrder._id}
        </p>
        <p>
          <strong>Status:</strong> {latestOrder.isPaid ? "Paid" : "Pending"}
        </p>
        <p>
          <strong>Total:</strong> ₹{latestOrder.totalPrice}
        </p>
        <p>
          <strong>Payment Method:</strong> {latestOrder.paymentMethod}
        </p>
      </div>

      {/* Shipping Details */}
      <div className="border p-4 rounded-lg shadow-md mt-6 space-y-1">
        <h2 className="text-xl font-semibold mb-2">📦 Shipping Details</h2>
        <p>
          <strong>Address:</strong> {latestOrder.shippingAddress.address}
        </p>
        <p>
          <strong>City:</strong> {latestOrder.shippingAddress.city}
        </p>
        <p>
          <strong>Postal Code:</strong> {latestOrder.shippingAddress.postalCode}
        </p>
        <p>
          <strong>Country:</strong> {latestOrder.shippingAddress.country}
        </p>
      </div>

      {/* Order Items */}
      <h2 className="text-xl font-semibold mt-6">🛒 Items:</h2>
      <ul className="mt-2 space-y-2">
        {latestOrder.orderItems.map((item, index) => (
          <li
            key={item.productId || index}
            className="flex justify-between border-b pb-2"
          >
            <span>
              {item.name} (₹{item.price}) × {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => navigate("/profile")}
        className="mt-6 px-4 py-2 bg-green-600 text-white rounded-lg"
      >
        View All Orders
      </button>
    </div>
  );
};

export default OrderConfirmation;
