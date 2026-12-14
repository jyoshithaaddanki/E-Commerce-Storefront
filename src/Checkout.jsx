
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    const order = {
      ...form,
      items: cart,
      total: cartTotal,
      date: new Date().toLocaleString(),
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));
    clearCart();
    navigate("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-container">
        <h2>Your cart is empty!</h2>
        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <p>Enter your delivery details</p>

      <form onSubmit={handleSubmit} className="checkout-form">
        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} required />
        <input name="phone" type="tel" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
        <textarea name="address" placeholder="Delivery Address" value={form.address} onChange={handleChange} required />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} required />
        <input name="pincode" placeholder="PIN Code" value={form.pincode} onChange={handleChange} required />

        <h3>Order Total: ${Number(cartTotal).toFixed(2)}</h3>

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
