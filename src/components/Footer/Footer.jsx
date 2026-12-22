import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import styles from "./Footer.module.css";

function Footer() {
  const { token, userName, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/Login", { replace: true });
  };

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
            {token ? (
              <>
                <span className={styles.userName} title={userName ? `Hello, ${userName}` : "Hello"}>
                  Hello, {userName || "there"}
                </span>
                <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="Login">Login</Link>
                <Link to="Register">Register</Link>
              </>
            )}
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
