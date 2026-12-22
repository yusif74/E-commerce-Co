import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import Product from './components/Product/Product';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Notfound from './components/Notfound/Notfound';
import { GuestRoute, ProtectedRoute } from './components/ProtectedRoute/ProtectedRoute';


function App() {

  let pathes = createBrowserRouter([
    {path:"" , element:<Layout/> , children:[
      // Home is public: anyone can open it, signed in or not.
      {index:true ,element :<Home/>},
      // Products stay locked behind a token.
      {path:'Product'  ,element :(
        <ProtectedRoute>
          <Product/>
        </ProtectedRoute>
      ) },
    ] },
    {path:'Register'  ,element :(
      <GuestRoute>
        <Register/>
      </GuestRoute>
    ) },
    {path:'Login'  ,element :(
      <GuestRoute>
        <Login/>
      </GuestRoute>
    ) },
    {path:'*'  ,element :<Notfound/> },
  ],{ basename: import.meta.env.BASE_URL })



  return (
    <>

      <RouterProvider router={pathes} > </RouterProvider>

    </>
  )
}

export default App
