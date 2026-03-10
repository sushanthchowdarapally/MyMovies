import React from 'react'
import "./index.css"
import { Link, useParams } from "react-router-dom"
const PopularMovies = (props) => {
  const { names } = props
  const { id, poster_path, title, overview, backdrop_path } = names
  return (
    <Link to ={`/movies/${id}`}>
      <div className='eachitem'>
        <img src={backdrop_path} alt={title} className='imgs' />
      </div>
    </Link>

  )
}

export default PopularMovies
