import axios from 'axios'
import { useFormik } from 'formik'
import { Link, useNavigate } from 'react-router-dom'
import * as Yup from 'yup'
import styles from './Register.module.css'
import { useState } from 'react';
import { useAuth } from '../../context/auth-context';

export default function Register() {
  let navigate = useNavigate()
  const { login } = useAuth()
  let [apiError , setError] = useState('')

  async function handleRegister(formsData) {
    setError('')
    try {
      const response = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', formsData)
      if (response.data.message == 'success' && response.data.token) {
        // The API returns a token on signup, so sign the user straight in.
        login(response.data.token, response.data.user?.name || formsData.name)
        navigate('/', { replace: true })
      } else if (response.data.message == 'success') {
        navigate('/Login')
      } else {
        setError('Registration failed. Please try again.')
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong. Please try again.')
    }
  }

  let validation = Yup.object({
    name: Yup.string().required('Name is require').min(3, 'min length is 3').max(10, 'max length is 10'),
    email: Yup.string().required('Email is required').email('enter valid email'),
    password: Yup.string().required('Password is required').matches(/^[A-Z][a-z0-9]{6,8}$/, 'password not matches'),
    rePassword: Yup.string().required('rePassword is required').oneOf([Yup.ref('password')], 'rePassword not matches'),
    phone: Yup.string().required('phone is required').matches(/^01[0125][0-9]{8}$/, 'phone not matches')
  })

  let formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    },
    validationSchema: validation,
    onSubmit: handleRegister
  })

  return (
    <>
      <section className={styles.page}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-6 col-xl-5">
              { apiError? <div className='text-danger bg-danger-subtle p-3 rounded-2 mb-3'>{apiError}</div> : null }
              <form className={styles.card} onSubmit={formik.handleSubmit}>
                <h2 className={styles.title}>Create Account</h2>
                <p className={styles.subtitle}>
                  Join E Co and start shopping today
                </p>

                {/* Name */}
                <div className="mb-3">
                  <label htmlFor="name" className={`form-label ${styles.label}`}>
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className={`form-control ${styles.input} ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`}
                    placeholder="Enter your name"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.name && formik.errors.name ? (
                    <div className="text-danger">{formik.errors.name}</div>
                  ) : null}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label htmlFor="email" className={`form-label ${styles.label}`}>
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`form-control ${styles.input} ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                    placeholder="Enter your email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.email && formik.errors.email ? (
                    <div className="text-danger">{formik.errors.email}</div>
                  ) : null}
                </div>

                {/* Password + Re-Password */}
                <div className="row">
                  <div className="col-12 col-md-6 mb-3">
                    <label htmlFor="password" className={`form-label ${styles.label}`}>
                      Password
                    </label>
                    <input
                      type="password"
                      id="password"
                      className={`form-control ${styles.input} ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`}
                      placeholder="Password"
                      name="password"
                      value={formik.values.password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.password && formik.errors.password ? (
                      <div className="text-danger">{formik.errors.password}</div>
                    ) : null}
                  </div>

                  <div className="col-12 col-md-6 mb-3">
                    <label htmlFor="rePassword" className={`form-label ${styles.label}`}>
                      Re-Password
                    </label>
                    <input
                      type="password"
                      id="rePassword"
                      className={`form-control ${styles.input} ${formik.touched.rePassword && formik.errors.rePassword ? 'is-invalid' : ''}`}
                      placeholder="Confirm password"
                      name="rePassword"
                      value={formik.values.rePassword}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                    {formik.touched.rePassword && formik.errors.rePassword ? (
                      <div className="text-danger">{formik.errors.rePassword}</div>
                    ) : null}
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-4">
                  <label htmlFor="phone" className={`form-label ${styles.label}`}>
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className={`form-control ${styles.input} ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`}
                    placeholder="Phone"
                    name="phone"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.touched.phone && formik.errors.phone ? (
                    <div className="text-danger">{formik.errors.phone}</div>
                  ) : null}
                </div>

                <button
                  type="submit"
                  className={`btn text-white w-100 ${styles.button}`}
                  disabled={formik.isSubmitting}
                >
                  {formik.isSubmitting ? 'Creating account...' : 'Register'}
                </button>


                {/* Login link */}
                <p className="text-center mt-3 mb-0">
                  Already have an account?{' '}
                  <Link to="/Login" className=" fw-semibold  text-decoration-none">
                    Login
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}