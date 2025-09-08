import React from 'react'
import { UserAuth } from '../context/AuthContext'
import { Navigate, useLocation } from 'react-router-dom'
const Protected = ({children}) => {
    const {user, authLoading}  = UserAuth()
    const location = useLocation()
    if (authLoading) {
        return null
    }
    if(!user){
        return <Navigate to="/" replace state={{ from: location }} />
    }
  return (
    children
  )
}

export default Protected
