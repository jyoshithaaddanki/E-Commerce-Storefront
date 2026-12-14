
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  const order = JSON.parse(localStorage.getItem("lastOrder") || "null");

  return (
    <div className="order-success">
      <div className="success-icon">✓</div>
      <h1>Order Placed Successfully!</h1>
      <p>Thank you for shopping with ShopEase.</p>

      {order && (
        <div className="order-details">
          <h3>Order Details</h3>
          <p><strong>Name:</strong> {order.name}</p>
          <p><strong>Email:</strong> {order.email}</p>
          <p><strong>Delivery Address:</strong> {order.address}, {order.city} - {order.pincode}</p>
          <p><strong>Total:</strong> ${Number(order.total).toFixed(2)}</p>
          <p><strong>Order Date:</strong> {order.date}</p>
        </div>
      )}

      <button onClick={() => navigate("/products")}>
        Continue Shopping
      </button>
    </div>
  );
}

export default OrderSuccess;
