import React from 'react'
import router from './router.jsx'
import {  Outlet, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'

const App = () => {
  return (
    <>
    <Navbar />
    <Outlet />
    </>
  )
}

export default App