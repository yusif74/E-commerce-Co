import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import Product from './components/Product/Product';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import Notfound from './components/Notfound/Notfound';


function App() {
  
  let pathes = createBrowserRouter([
    {path:"" , element:<Layout/> , children:[
      {index:true ,element :<Home/>},
      {path:'Product'  ,element :<Product/> },
    ] },
    {path:'Register'  ,element :<Register/> },
    {path:'Login'  ,element :<Login/> },
    {path:'*'  ,element :<Notfound/> },
  ],{ basename: import.meta.env.BASE_URL })



  return (
    <>

      <RouterProvider router={pathes} > </RouterProvider>

    
    </>
  )
}

export default App