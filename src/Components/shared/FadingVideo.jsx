import { useRef, useEffect } from 'react'

const FADE_MS = 500
const FADE_OUT_LEAD = 0.55

export default function FadingVideo({ src, className, style, containerClass }) {
  const videoRef = useRef(null)
  const rAFRef = useRef(null)
  const fadingOutRef = useRef(false)
  const listenersRef = useRef([])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    function fadeTo(target, duration) {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current)
      const start = performance.now()
      const startOpacity = parseFloat(video.style.opacity) || 0
      const delta = target - startOpacity

      function tick(now) {
        const elapsed = now - start
        const progress = Math.min(elapsed / duration, 1)
        video.style.opacity = startOpacity + delta * progress
        if (progress < 1) {
          rAFRef.current = requestAnimationFrame(tick)
        }
      }
      rAFRef.current = requestAnimationFrame(tick)
    }

    function onLoadedData() {
      video.style.opacity = '0'
      video.play()
      fadeTo(1, FADE_MS)
    }

    function onTimeUpdate() {
      if (!fadingOutRef.current && video.duration - video.currentTime <= FADE_OUT_LEAD && video.duration - video.currentTime > 0) {
        fadingOutRef.current = true
        fadeTo(0, FADE_MS)
      }
    }

    function onEnded() {
      video.style.opacity = '0'
      setTimeout(() => {
        video.currentTime = 0
        video.play()
        fadingOutRef.current = false
        fadeTo(1, FADE_MS)
      }, 100)
    }

    video.loop = false
    video.style.opacity = '0'

    video.addEventListener('loadeddata', onLoadedData)
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('ended', onEnded)
    listenersRef.current = [onLoadedData, onTimeUpdate, onEnded]

    return () => {
      if (rAFRef.current) cancelAnimationFrame(rAFRef.current)
      video.removeEventListener('loadeddata', onLoadedData)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('ended', onEnded)
    }
  }, [])

  return (
    <div className={containerClass}>
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        src={src}
        className={className}
        style={style}
      />
    </div>
  )
}
