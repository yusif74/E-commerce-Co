import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
 return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          {/* Logo + description */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              E <span>Co</span>
            </Link>
            <p>Your one-stop online store for quality products at fair prices.</p>
          </div>

          {/* Shop */}
          <div>
            <h3>Shop</h3>
            <Link to="">Home</Link>
            <Link to="Product">Products</Link>
            <Link to="Login">Login</Link>
            <Link to="Register">Register</Link>
          </div>

          {/* Social */}
          <div>
            <h3>Follow Us</h3>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} E Co. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer