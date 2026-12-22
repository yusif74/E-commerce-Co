import { Link ,useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/auth-context";
import styles from "./Login.module.css";
import { useFormik } from "formik";
import axios from 'axios'
import * as Yup from 'yup'
import { useState } from 'react';

function Login() {

  let navigate = useNavigate()
  let location = useLocation()
  const { login } = useAuth()
  let [Err , setError] = useState('')
  // Shown once, right after a successful Register sends the user here.
  const justRegistered = Boolean(location.state?.registered)

  // Go back to the internal page the user originally wanted, if any.
  const from = location.state?.from
  const destination =
    from?.pathname && from.pathname !== '/Login' && from.pathname !== '/Register'
      ? `${from.pathname}${from.search || ''}`
      : '/'

 async function handleLogin(data){
    setError('')
    try {
      const response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', data)
      if (response.data.message == 'success' && response.data.token) {
        login(response.data.token, response.data.user?.name)
        navigate(destination, { replace: true })
      } else {
        setError('Login failed. Please try again.')
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong. Please try again.')
    }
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
              { !Err && justRegistered ? <div className='text-success bg-success-subtle p-3 rounded-2 mb-3'>Account created successfully. Please login.</div> : null }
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
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? 'Logging in...' : 'Login'}
                </button>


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
