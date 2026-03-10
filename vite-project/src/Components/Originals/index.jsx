import React from 'react'
import "./index.css"
import { Oval } from 'react-loader-spinner'  // added loader

const Originals = (props) => {
    const {objs} = props
    if (!objs) {
        return (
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
        )
    }
    const{title, poster_path, backdrop_path,overview} = objs

  return (
    <div className='bg-originals' style={{backgroundImage:`url(${backdrop_path})`,backgroundSize:"cover", height:"605px", width:"100vw"}}>
      <div  className="banner-content">
        <h1 className="banner-title">{title}</h1>
        <p className="banner-overview">{overview}</p>
        <button className="play-btn">play</button>
      </div>
    </div>
  )
}

export default Originals
