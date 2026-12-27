import {youtubeEmbedUrl} from '../../utils/video.mjs'

const VideoPlayer = ({videoUrl}) => {
  const url = youtubeEmbedUrl(videoUrl)
  if (!url) return <p role="alert">Video unavailable.</p>
  return (
    <div className="video-container">
      <iframe
        title="Video player"
        src={url}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{width: '100%', aspectRatio: '16 / 9', border: 0}}
      />
    </div>
  )
}

export default VideoPlayer
