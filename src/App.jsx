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
    {path:"" , element:(
      <ProtectedRoute>
        <Layout/>
      </ProtectedRoute>
    ) , children:[
      {index:true ,element :<Home/>},
      {path:'Product'  ,element :<Product/> },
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
