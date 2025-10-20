import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './components/home/Home';
import Portfolio from "./components/portfolio/Portfolio";
import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Notfound from './components/notfound/Notfound';



const routes = createBrowserRouter([
  {
    path: '/', element: <Layout/>, children: [
      { index: true, element: <Home /> },
      {path:'about',element:<About/>},
      {path:'portfolio',element:<Portfolio/>},
      {path:'contact',element:<Contact/>},
      {path:'*',element:<Notfound/>},

    ]
  }

])

function App() {


  return (
    <>
    
      <RouterProvider router={routes}></RouterProvider>

    </>
  )
}

export default App
