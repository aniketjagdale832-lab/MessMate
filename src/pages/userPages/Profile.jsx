import React, { useContext } from 'react'
import { AuthContext } from '../../contextApi/AuthContextProvider'

const Profile = () => {
  const {user} = useContext(AuthContext)
  return (
    <>
    <h2>Profile Info</h2>
    <h4>Name : {user.email}</h4>

    </>
  )
}

export default Profile