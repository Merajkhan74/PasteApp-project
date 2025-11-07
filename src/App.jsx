import './App.css'
// import {createBrowserRouter} from 'react-router-dom'
import { createBrowserRouter, RouterProvider } from "react-router-dom"; 
import { Toaster } from 'react-hot-toast';
import Navbar from './assets/Component/Navbar'
import Home from './assets/Component/Home'
import Paste from './assets/Component/Paste'
import Viewpast from './assets/Component/Viewpast'
// const router=createBrowserRouter();
const  router = createBrowserRouter(
  [
    {
      path: '/',     
      element: 
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:'/paste',
      element:
      <div>
        <Navbar/>
        <Paste/>
      </div>
    },
    {
      path:'/paste/:id',
      element:
      <div>
        <Navbar/>
        <Viewpast/>
      </div>
    },
  ]
)

function App() {
  

  return (
    <>
    <div>
     
    <RouterProvider router={router} />
    <Toaster position="top-right" reverseOrder={false} />
    </div>
    </>
  )
}

export default App
