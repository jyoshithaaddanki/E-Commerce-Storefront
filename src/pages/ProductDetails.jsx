
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    setProduct(null);
    setError("");

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        if (!response.ok) throw new Error("Product not found");
        return response.json();
      })
      .then((data) => {
        if (!data || !data.id) throw new Error("Product not found");
        setProduct(data);
      })
      .catch(() => setError("Product not found."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <h2 className="message">Loading product...</h2>;

  if (error) {
    return (
      <div className="message">
        <h2>{error}</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div className="details-content">
        <p className="category">{product.category}</p>

        <h1>{product.title}</h1>

        <h2 className="price">${product.price.toFixed(2)}</h2>

        <p>{product.description}</p>

        <p>⭐ {product.rating?.rate ?? "N/A"} / 5</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <br /><br />

        <Link to="/products">← Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetails;
