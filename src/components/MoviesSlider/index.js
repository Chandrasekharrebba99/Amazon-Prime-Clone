import {useEffect, useRef, useState} from 'react'
import MovieItem from '../MovieItem'
import {scrollBounds} from '../../utils/video.mjs'
import './index.css'

const MoviesSlider = ({moviesList}) => {
  const track = useRef(null)
  const [bounds, setBounds] = useState({canPrevious: false, canNext: false})
  useEffect(() => {
    const element = track.current
    if (!element) return undefined
    const update = () => {
      const next = scrollBounds(element.scrollLeft, element.clientWidth, element.scrollWidth)
      setBounds(previous => previous.canPrevious === next.canPrevious && previous.canNext === next.canNext ? previous : next)
    }
    update()
    element.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update)
    observer?.observe(element)
    return () => {
      element.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer?.disconnect()
    }
  }, [moviesList])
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
          <button type="button" disabled={!bounds.canPrevious} onClick={() => scroll(-1)}>Previous videos</button>
          <button type="button" disabled={!bounds.canNext} onClick={() => scroll(1)}>Next videos</button>
        </div>
      )}
    </div>
  )
}

export default MoviesSlider
