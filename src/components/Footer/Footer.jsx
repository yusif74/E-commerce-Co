import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <Link to="" className={styles.logo}>
            E <span>Co</span>
          </Link>

          <nav className={styles.links}>
            <Link to="">Home</Link>
            <Link to="Product">Products</Link>
            <Link to="Login">Login</Link>
            <Link to="Register">Register</Link>
          </nav>
        </div>

        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} E Co. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
