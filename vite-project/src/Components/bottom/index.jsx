import React from 'react'
import { Link } from 'react-router-dom'
import './index.css'    

const Bottom = () => {
  return (
    <div className='bottom-bg'>
        <div className='icon'>
            <Link to={"https://www.google.com/"}><img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772706555/google_r1klso.png" alt="Google" /></Link>
            <Link to={"https://www.twitter.com"}><img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772706698/twitter_s8ecqu.png" alt="Twitter" /></Link>
            <Link to={"https://www.instagram.com"}><img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772706740/instagram_ftt1nl.png" alt="Instagram" /></Link>
            <Link to={"https://www.youtube.com"}><img src="https://res.cloudinary.com/dvb2ogryy/image/upload/v1772706788/youtube_wcrj9a.png" alt="YouTube" /></Link>
        </div>
        <div className='contact'>
            <p>Contact Us</p>
        </div>
      
    </div>
  )
}

export default Bottom
