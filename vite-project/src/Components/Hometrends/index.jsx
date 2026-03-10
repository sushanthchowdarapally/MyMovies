import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './index.css'
import { Oval } from 'react-loader-spinner'  // added loader

const Hometrends = (props) => {
    const {names} = props
    if (!names || names.length < 6) {
    return (<div className="loader-container">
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
   const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
  };
  return (
    <div>
        <h1 className="title">Trending Movies</h1>
        <Slider {...settings}>
      <div className="classtrends">
        <img src={names[0].backdrop_path} alt={names[0].title} width={"300px"} className="Img"/>
      </div>
      <div className="classtrends"> 
        <img src={names[1].backdrop_path} alt={names[1].title} width={"300px"} className="Img"/>
      </div>
      <div className="classtrends"> 
        <img src={names[2].backdrop_path} alt={names[2].title} width={"300px"} className="Img"/>
      </div>
      <div className="classtrends"> 
        <img src={names[3].backdrop_path} alt={names[3].title} width={"300px"} className="Img"/>                   
      </div>
        <div className="classtrends">   
        <img src={names[4].backdrop_path} alt={names[4].title} width={"300px"} className="Img"/>                  
      </div>
       <div className="classtrends">
        <img src={names[5].backdrop_path} alt={names[5].title} width={"300px"} className="Img"/>
        </div>  
        <div className="classtrends">
        <img src={names[6].backdrop_path} alt={names[6].title} width={"300px"} className="Img"/>
        </div>
        <div className="classtrends" >
        <img src={names[7].backdrop_path} alt={names[7].title} width={"300px"} className="Img"/>
        </div>
        <div className="classtrends">
        <img src={names[8].backdrop_path} alt={names[8].title} width={"300px"} className="Img"/>
        </div>
        <div className="classtrends">
        <img src={names[9].backdrop_path} alt={names[9].title} width={"300px"} className="Img"/>
        </div>
        
        
    </Slider>
    </div>
    
  );

}

export default Hometrends;