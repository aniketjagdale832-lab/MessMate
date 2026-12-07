import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../contextApi/AuthContextProvider';

const Navbar = () => {
  
  const {user, setUser}  = useContext(AuthContext);
  const navigate = useNavigate();


  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('isLogin');
    navigate('/login')
  }
  return (
    <>
    <Link to="/">Home</Link>
    {user ? 
            <button onClick={handleLogout}>Logout</button>
        : <button onClick={()=> navigate('/login')}>Login</button>
    }

    </>
  )
}

export default Navbar