import React from 'react'
import "./index.css"
const PopMovList = (props) => {
  const { names } = props
  const { adult, backdrop_path, budget, genres, id, overview, poster_path, release_date, runtime, similar_movies, spoken_languages, title, vote_average, vote_count } = names


  return (
    <div className='whole-cont'>
      <div className='bg-originals' style={{ backgroundImage: `url(${backdrop_path})`, backgroundSize: "cover", height: "605px", width: "100vw" }}>
        <div className="banner-content">
          <h1 className="banner-title">{title}</h1>
          <p className="banner-overview">{overview}</p>
          <button className="play-btn">play</button>
        </div>
      </div>

      <div className='mid-cont'>
        <div >
          <p className='pop-heading'>Genre</p>
          {genres.map(each=>{
            return <p className='pop-para'>{each.name}</p>
          })}
        </div>

        <div>
          <p className='pop-heading'>Audio Available</p>
          {spoken_languages.map(each =>{
            return <p className='pop-para'>{each.english_name}</p>
          })}
        </div>

        <div>
          <div>
            <p className='pop-heading'>Rating Count</p>
            <p className='pop-para'>{vote_count}</p>
          </div>
          <div>
            <p className='pop-heading'>Rating Average</p>
            <p className='pop-para'>{vote_average}</p>
          </div>
        </div>

        <div>
          <div>
            <p className='pop-heading'>Budget</p>
            <p className='pop-para'>{budget}</p>
          </div>
          <div>
            <p className='pop-heading'>Release date</p>
            <p className='pop-para'>{release_date}</p>
          </div>
        </div>

      </div>

      <div>
        <p>More Like This</p>
        <div className='bottom-cont'>
          {similar_movies.map(each=>{
            return(
              <div className='eachitem'>
                <img src={each.backdrop_path} alt={each.title} className='imgs' />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default PopMovList
