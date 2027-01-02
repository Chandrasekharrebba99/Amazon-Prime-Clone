export function youtubeEmbedUrl(value) {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
    let id
    if (['youtube.com', 'www.youtube.com'].includes(url.hostname) && url.pathname === '/watch') {
      id = url.searchParams.get('v')
    } else if (url.hostname === 'youtu.be') {
      id = url.pathname.slice(1)
    }
    return /^[a-zA-Z0-9_-]{11}$/.test(id || '') ? 'https://www.youtube.com/embed/' + id : null
  } catch {
    return null
  }
}

export function scrollBounds(position, viewport, content) {
  const end = Math.max(0, content - viewport)
  return {canPrevious: position > 1 && end > 0, canNext: position < end - 1}
}
