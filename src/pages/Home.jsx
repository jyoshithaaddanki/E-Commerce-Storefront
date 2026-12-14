
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO SHOEASE</span>

          <h1>
            Discover Your
            <br />
            <span>Shopping Style</span>
          </h1>

          <p>
            Explore amazing products, enjoy great prices,
            and experience a smarter way to shop.
          </p>

          <Link to="/products" className="shop-btn">
            Explore Products →
          </Link>

          <div className="hero-stats">
            <div>
              <h3>100+</h3>
              <p>Products</p>
            </div>
            <div>
              <h3>Easy</h3>
              <p>Shopping</p>
            </div>
            <div>
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
            alt="Modern shopping store"
          />
          <div className="image-label">
            <span>✨</span>
            <div>
              <strong>Shop Your Favorites</strong>
              <p>Find something you love!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span>🚚</span>
          <h3>Free Delivery</h3>
          <p>On selected orders</p>
        </div>

        <div className="feature-card">
          <span>💳</span>
          <h3>Secure Payment</h3>
          <p>Safe shopping experience</p>
        </div>

        <div className="feature-card">
          <span>⭐</span>
          <h3>Quality Products</h3>
          <p>Shop with confidence</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
