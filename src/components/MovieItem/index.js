import {useEffect, useRef, useState} from 'react'
import VideoPlayer from '../VideoPlayer'
import './index.css'

const MovieItem = ({arr, number}) => {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  const trigger = useRef(null)

  useEffect(() => {
    const element = dialog.current
    if (open && element && !element.open) element.showModal()
  }, [open])

  const close = () => {
    if (dialog.current && dialog.current.open) dialog.current.close()
    setOpen(false)
    if (trigger.current) trigger.current.focus()
  }

  return (
    <div>
      <button ref={trigger} className="trigger-button" type="button" onClick={() => setOpen(true)}>
        <img src={arr.thumbnailUrl} alt={'Play ' + arr.categoryId.toLowerCase() + ' video ' + number} />
      </button>
      {open && (
        <dialog
          ref={dialog}
          className="video-dialog"
          aria-label="Video player"
          onCancel={event => { event.preventDefault(); close() }}
          onClick={event => { if (event.target === dialog.current) close() }}
        >
          <button type="button" onClick={close} aria-label="Close video">Close</button>
          <VideoPlayer videoUrl={arr.videoUrl} />
        </dialog>
      )}
    </div>
  )
}

export default MovieItem
