import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import styles from "./Navbar.module.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { token, userName, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/Login", { replace: true });
  };

  // NavLink بيدّينا isActive، ونستخدمها نحط كلاس active
  const getLinkClass = ({ isActive }) => (isActive ? styles.active : "");

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="" className={styles.logo} onClick={closeMenu}>
          E <span>Co</span>
        </Link>

        {/* Hamburger button (mobile only) */}
        <button
          className={`${styles.toggle} ${open ? styles.open : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Links */}
        <ul className={`${styles.links} ${open ? styles.open : ""}`}>
          <li>
            <NavLink to="" end className={getLinkClass} onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="Product" className={getLinkClass} onClick={closeMenu}>
              Products
            </NavLink>
          </li>
          {token ? (
            <>
              <li className={styles.userItem}>
                <span className={styles.greeting} title={userName ? `Hello, ${userName}` : "Hello"}>
                  <span className={styles.avatar} aria-hidden="true">
                    {(userName || "?").trim().charAt(0).toUpperCase()}
                  </span>
                  <span className={styles.greetingText}>
                    Hello, <strong>{userName || "there"}</strong>
                  </span>
                </span>
              </li>
              <li>
                <button type="button" className={styles.logoutBtn} onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="Login" className={getLinkClass} onClick={closeMenu}>
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink to="Register" className={getLinkClass} onClick={closeMenu}>
                  Register
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}


export default Navbar