import { Link ,useNavigate } from "react-router-dom";
import styles from "./Login.module.css";
import { useFormik } from "formik";
import axios from 'axios'
import * as Yup from 'yup'
import { useState } from 'react';

function Login() {

  let navigate = useNavigate()
  let [Err , setError] = useState('')
 async function handleLogin(data){
    console.log("Login")
    console.log(data)

    await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', data )
    .then((response)=>{
      console.log(response)
      if(response.data.message  == 'success' ){
        navigate('/')
      }
    })
    .catch((error)=>{
      setError(error.response.data.message)

    })
    
  }


  let validation = Yup.object({
      email: Yup.string().required('Email is required').email('enter valid email'),
      password: Yup.string().required('Password is required').matches(/^[A-Z][a-z0-9]{6,8}$/, 'password not matches'), 
    })

 let formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validation,
    onSubmit:handleLogin
  });

  return (
    <>
      <section className={styles.page}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-6 col-xl-5">
              { Err? <div className='text-danger bg-danger-subtle p-3 rounded-2 mb-3'>{Err}</div> : null }
              <form className={styles.card} onSubmit={formik.handleSubmit} >
                <h2  className={styles.title}>Welcome Back</h2>
                <p className={styles.subtitle}>Login to your E Co account</p>

                {/* Email */}
                <div className="mb-3">
                  <label
                    htmlFor="email"
                    className={`form-label ${styles.label}`}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`form-control ${styles.input} ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''} `}
                    placeholder="Enter your email"
                    name="email"
                    value = {formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.email && formik.errors.email ? ( <div className="text-danger">{formik.errors.email}</div> ) : null}
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label
                    htmlFor="password"
                    className={`form-label ${styles.label}`}
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    className={`form-control ${styles.input}  ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''} `}
                    placeholder="Enter your password"
                    name="password"
                    value = {formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.password && formik.errors.password ? ( <div className="text-danger">{formik.errors.password}</div> ) : null}
                </div>

                <button
                  type="submit"
                  className={`btn text-white w-100 ${styles.button}`}
                >
                  Login
                </button>

                {/* Back button */}
                <Link
                  to="/"
                  className={`btn text-white w-100 mt-3 ${styles.button}`}
                >
                  Back to Home
                </Link>

                {/* Register link */}
                <p className="text-center mt-3 mb-0">
                  Don't have an account?{" "}
                  <Link
                    to="/Register"
                    className="fw-semibold text-decoration-none"
                  >
                    Register
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
