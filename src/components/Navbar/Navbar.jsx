import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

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
        </ul>
      </div>
    </nav>
  );
}


export default Navbar