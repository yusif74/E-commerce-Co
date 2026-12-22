import { Link } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import styles from "./Home.module.css";

function Home() {
  const { token, userName } = useAuth();

  return (
    <main className={styles.home}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.dot} aria-hidden="true" />
          {token && userName ? (
            <>
              Hello, <strong>{userName}</strong>
            </>
          ) : (
            <>
              Welcome to <strong>E Co</strong>
            </>
          )}
        </p>

        <h1 className={styles.title}>
          Quality products,
          <br />
          <span>fair prices.</span>
        </h1>

        <p className={styles.subtitle}>
          Shop men&apos;s and women&apos;s fashion and everyday electronics in
          one calm, simple store.
        </p>

        <Link to="/Product" className={styles.button}>
          Shop Products
          <span className={styles.arrow} aria-hidden="true">
            &rarr;
          </span>
        </Link>

        <p className={styles.categories}>Men &middot; Women &middot; Electronics</p>
      </div>
    </main>
  );
}

export default Home;
