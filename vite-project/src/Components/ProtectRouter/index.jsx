import React from 'react'
import Cookies from 'js-cookie'
import { Navigate } from 'react-router-dom'
const ProtectRouter = ({children}) => {
    const token = Cookies.get("jwttoken")
    if(token === undefined){
        return <Navigate to="/login" replace/>
    }
  return (
    children
  )
}

export default ProtectRouter
