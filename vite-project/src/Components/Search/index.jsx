import React from 'react'
import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import "./index.css"
import HomeHeader from '../HomeHeader'
import { Oval } from 'react-loader-spinner'  // added loader
const Search = () => {

    const [input, setInput] = useState("")
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    const fetcheData = async () => {
        const token = Cookies.get("jwttoken")
        const options = {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` }
        }
        const response = await fetch(`https://apis.ccbp.in/movies-app/movies-search?search=${input}`, options)
        console.log(`https://apis.ccbp.in/movies-app/movies-search?search=${input}`)
        const jsondata = await response.json()
        if (response.ok) {
            setData(jsondata.results)
        }
        setIsLoading(false)

    }
    return (
        <div className='whole-search-cont'>
            <div className='home-header' >
                <HomeHeader inputdata={setInput} fetcheData={fetcheData}/>
            </div>
            <div className='search-cont'>
                {data.map(each => {
                    return (
                        <div className='search-mov-cont' key={each.id}>
                            <img src={each.backdrop_path} alt={each.title} className='search-mov-img' />
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default Search
