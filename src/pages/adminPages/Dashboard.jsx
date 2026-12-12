import React, { useContext } from 'react'
import { AuthContext } from '../../contextApi/AuthContextProvider'

const Dashboard = () => {

  const {user} = useContext(AuthContext)
  return (
    <>
    <h1>Admin Dashboard</h1>
    <p>Email : {user?.email}</p>
    </>
  )
}

export default Dashboard