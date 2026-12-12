import React, { useContext } from 'react'
import { AuthContext } from './contextApi/AuthContextProvider'
import { Navigate, Outlet,  } from 'react-router-dom';

const AdminProtected = () => {
   const {user}=useContext(AuthContext);
  
  
  return  user?.role === "admin"
    ? <Outlet />
    : <Navigate to="/login" replace />;

};

export default AdminProtected