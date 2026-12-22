import { Link } from "react-router-dom";
import styles from "./Notfound.module.css";

function Notfound() {
   
    return (
    <section className={styles.page}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-6 col-xl-5">
            <div className={styles.card}>
              <h1 className={styles.code}>404</h1>
              <h2 className={styles.title}>Page Not Found</h2>
              <p className={styles.text}>
                Oops! The page you are looking for doesn't exist or has been
                moved.
              </p>

              <Link to="/" className={`btn w-100 ${styles.button}`}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );



}

export default Notfound