import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import PopularMovies from '../PopularMov'
import HomeHeader from '../HomeHeader'
import "./index.css"
import Bottom from '../bottom'
import { Oval } from 'react-loader-spinner'  // added loader

const Popular = () => {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const token = Cookies.get("jwttoken")
    const options = {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
    const response = await fetch("https://apis.ccbp.in/movies-app/popular-movies", options)
    const jsondata = await response.json()
    if (response.ok) {
      setData(jsondata.results)
    }
    setIsLoading(false)
  }
  return (
    <div className='popular-container'>
      <div>
        <HomeHeader />
      </div>
      {isLoading && (
        <div className="loader-container">
          <Oval
            height={80}
            width={80}
            color="#ffffff"
            ariaLabel="loading"
            secondaryColor="#ffffff"
            strokeWidth={2}
            strokeWidthSecondary={2}
          />
        </div>
      )}
      <div className='movies-grid'>
        {data.map(each => {
          return <PopularMovies names={each} key={each.id} />
        })}
      </div>
      <div>
        <Bottom />
      </div>

    </div>
  )
}

export default Popular
