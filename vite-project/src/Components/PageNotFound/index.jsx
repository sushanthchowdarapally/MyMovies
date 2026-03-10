import React from 'react'
import { useNavigate } from 'react-router-dom'
import './index.css'

const PageNotFound = () => {
  const navigate = useNavigate()
  const home = () => {
    navigate("/")
  }
  return (
    <div className='bg'>
      <h1 className='heading'>Lost Your Way?</h1>
      <h1 className='para'>we are sorry the page you requested could not be foundPlease go back to the homepage.</h1>
      <button onClick={home} className='button'>Go to homepage</button>
      
    </div>
  )
}

export default PageNotFound
