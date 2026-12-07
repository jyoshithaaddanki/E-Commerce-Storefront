
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">WELCOME TO SHOEASE</p>

          <h1>
            Discover Your
            <br />
            Shopping Style
          </h1>

          <p>
            Find amazing products at great prices.
            Shop your favorites with ease!
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <span>🛍️</span>
        </div>
      </section>

      <section className="features">
        <div>
          <h3>🚚 Free Delivery</h3>
          <p>On selected orders</p>
        </div>

        <div>
          <h3>💳 Secure Payment</h3>
          <p>Safe shopping experience</p>
        </div>

        <div>
          <h3>⭐ Quality Products</h3>
          <p>Shop with confidence</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
