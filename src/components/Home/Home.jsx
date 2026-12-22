import { Link } from "react-router-dom";
import styles from "./Home.module.css";

function Home() {
  return (
    <main className={styles.home}>
      <h1 className={styles.title}>
        E <span>Co</span>
      </h1>
      <p className={styles.subtitle}>Quality products at fair prices.</p>
      <Link to="Product" className={styles.button}>
        Shop Products
      </Link>
    </main>
  );
}

export default Home;
