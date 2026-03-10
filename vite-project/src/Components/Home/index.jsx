import React, { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import Originals from '../Originals'
import './index.css'
import Hometrends from '../Hometrends'
import HomeOri from '../HomeOri'
import HomeHeader from '../HomeHeader'
import Bottom from '../bottom'

const Home = () => {
    const [data, setData] = useState([])
    const [data1, setData1] = useState([])
    useEffect(() => {
        fetchedData()
    }, [])

    const fetchedData = async () => {
        const token = Cookies.get("jwttoken")
        const options = {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` }
        }
        const response = await fetch("https://apis.ccbp.in/movies-app/originals", options)
        const response1 = await fetch("https://apis.ccbp.in/movies-app/trending-movies", options)
        const jsondata = await response.json()
        const jsondata1 = await response1.json()
        if (response.ok) {
            setData(jsondata.results)
            setData1(jsondata1.results)
        }

    }

    const len = data.length
    const math = Math.floor(Math.random() * len)
    return (
        <div className='home'>
            <div className='home-header' >
                <HomeHeader />
            </div>
            <div className='home-objs'>
                <Originals objs={data[math]} />
            </div>
            <div>
                <div className='home-trends'>
                    {<Hometrends names={data1} />}
                </div>
                <div className='home-ori'>
                    {<HomeOri names={data} />}
                </div>
            </div>
            <div>
                <Bottom />
            </div>
        </div>

    )
}


export default Home
