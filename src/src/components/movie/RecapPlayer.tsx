import { useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react'

interface RecapPlayerProps {
  videoUrl: string
  poster?: string
  title?: string
}

export function RecapPlayer({
  videoUrl,
  poster,
  title = 'Movie Recap',
}: RecapPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)

  async function togglePlayback() {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      try {
        await video.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    } else {
      video.pause()
      setPlaying(false)
    }
  }

  function toggleMute() {
    const video = videoRef.current
    if (!video) return

    video.muted = !video.muted
    setMuted(video.muted)
  }

  async function toggleFullscreen() {
    const video = videoRef.current
    if (!video) return

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await video.requestFullscreen()
      }
    } catch {
      // Fullscreen may not be supported by every browser.
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
      <div className="relative aspect-video">
        <video
          ref={videoRef}
          src={videoUrl}
          poster={poster}
          title={title}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
        />

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? 'Pause video' : 'Play video'}
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur"
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur"
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur"
            >
              <Maximize size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
