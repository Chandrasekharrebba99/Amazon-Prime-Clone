import {useRef} from 'react'
import MovieItem from '../MovieItem'
import './index.css'

const MoviesSlider = ({moviesList}) => {
  const track = useRef(null)
  const scroll = direction => {
    const element = track.current
    if (element) element.scrollBy({left: direction * element.clientWidth, behavior: 'smooth'})
  }

  if (moviesList.length === 0) return <p>No videos available.</p>
  return (
    <div className="slider-container">
      <div className="slider-track" ref={track}>
        {moviesList.map((movie, index) => (
          <MovieItem arr={movie} number={index + 1} key={movie.id} />
        ))}
      </div>
      {moviesList.length > 1 && (
        <div className="slider-controls">
          <button type="button" onClick={() => scroll(-1)}>Previous videos</button>
          <button type="button" onClick={() => scroll(1)}>Next videos</button>
        </div>
      )}
    </div>
  )
}

export default MoviesSlider
