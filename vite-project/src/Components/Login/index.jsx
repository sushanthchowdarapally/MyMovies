import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import Header from '../LoginHeader'
import './index.css'
const Login = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [errmess, setErrmess] = useState("")
  const navigate = useNavigate()

  const nameChange = (event) => {
    setUsername(event.target.value)
  }
  const passChange = (event) => {
    setPassword(event.target.value)
  }

  const submitsuccess = (jwtToken) => {
    
    Cookies.set("jwttoken", jwtToken, { expires: 7 })
    Cookies.set("credentials", JSON.stringify({ username, password }), { expires: 7 })
    navigate("/")
  }
  const errormess = (error) => {
    setErrmess(error)
  }

  const submitted = async (event) => {
    event.preventDefault()
    const obj = {
      username, password
    }
    const options = {
      method: "POST",
      body: JSON.stringify(obj)
    }
    const data = await fetch("https://apis.ccbp.in/login", options)
    const response = await data.json()

    
    if (data.ok) {
      submitsuccess(response.jwt_token)
      console.log(response)
    }
    else {
      errormess(response.err_msg)
    }


  }
  const token = Cookies.get("jwttoken")
  if (token !==undefined){
    return <Navigate to= "/" replace/>
  }
  return (
    <div className='Bg-img-login'>
      <Header />
      <div className='login-div'>
        <form onSubmit={submitted} className='login-container'>
          <h1>Login</h1>
          <div>
            <p className='nam-pas-heading'>USERNAME</p>
            <input type='text' placeholder='Name' onChange={nameChange} className='Name-class' />
          </div>
          <div>
            <p className='nam-pas-heading'>PASSWORD</p>
            <input type='password' placeholder='Paswd' onChange={passChange} className='Pass-class' />
          </div>
          <p>{errmess}</p>
          <button type='submit' className='button-login'>Login</button>
        </form>
      </div>
    </div>
  )
}

export default Login
