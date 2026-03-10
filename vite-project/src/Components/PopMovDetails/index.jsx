import React, { useEffect, useState, } from 'react'
import Cookies from 'js-cookie'
import PopMovList from '../PopMovList'
import { useParams } from 'react-router-dom'
import Bottom from '../bottom'
import HomeHeader from '../HomeHeader'
import './index.css'

const PopMovDetails = () => {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const { id } = useParams()

  useEffect(()=>{
    fetcheData()
  },[id])

  const fetcheData = async() =>{
    const token = Cookies.get("jwttoken")
    const options = {
      method:"GET",
      headers : {Authorization:`Bearer ${token}`}
    }

    const response = await fetch(`https://apis.ccbp.in/movies-app/movies/${id}`,options)
    const jsondata = await response.json()

    if(response.ok){
      setData(jsondata.movie_details)
    }
    setIsLoading(false) 
  }
  return (
    <div className='details-cont'>
      <div>
        <HomeHeader />  
      </div>
      {isLoading ? <p>Loading...</p> : <PopMovList names={data} key={data?.id}/>}   
      <div>
        <Bottom />
        </div>   
    </div>
  )
}

export default PopMovDetails


