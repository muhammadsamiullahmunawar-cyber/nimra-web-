import { useCallback, useEffect, useRef, useState } from "react";

// Use the original 16:9 source: it preserves the complete character framing.
// The source itself contains its generator watermark; it is intentionally not altered.
const CAKE_VIDEO_SRC = "/media/nimra-cake-widescreen.mp4";
const CAKE_POSTER = "/media/nimra-cake-poster.jpg";

export default function CakeVideo({ step, onEnded, onReplay }: { step: number; onEnded: () => void; onReplay: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const handleEnded = useCallback(() => {
    setPlaying(false);
    if (step === 1) onEnded();
  }, [onEnded, step]);

  const play = useCallback(async () => {
    const video = ref.current;
    if (!video) return;
    setFailed(false);
    try {
      video.currentTime = 0;
      video.muted = muted;
      await video.play();
      setPlaying(true);
    } catch {
      // A failed playback attempt must never mark the chapter as complete.
      setPlaying(false);
      setFailed(true);
    }
  }, [muted]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (step === 0) {
      video.pause();
      video.currentTime = 0;
      setPlaying(false);
    }
    if (step >= 3) {
      video.pause();
      setPlaying(false);
    }
  }, [step]);

  useEffect(() => () => ref.current?.pause(), []);

  return (
    <div className={`cake-video-wrap ${step >= 3 ? "is-done" : ""}`}>
      <div className="cake-video-frame">
        <video
          ref={ref}
          src={CAKE_VIDEO_SRC}
          preload="metadata"
          poster={CAKE_POSTER}
          muted={muted}
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          controls={false}
          onContextMenu={(e) => e.preventDefault()}
          onEnded={handleEnded}
          onError={() => { setPlaying(false); setFailed(true); }}
          aria-label="Nimra and Hashir celebrating with a chocolate vanilla cake"
        />
      </div>
      {failed && step === 1 && (
        <div className="cake-playback-error" role="alert">
          <span>The celebration video could not play.</span>
          <button type="button" onClick={() => void play()}>Try again</button>
        </div>
      )}
      {step === 1 && !playing && !failed && (
        <button type="button" className="cake-replay" onClick={() => void play()}>Play celebration</button>
      )}
      {playing && (
        <button
          type="button"
          className="cake-replay cake-sound-toggle"
          onClick={() => {
            const nextMuted = !muted;
            setMuted(nextMuted);
            if (ref.current) ref.current.muted = nextMuted;
          }}
          aria-label={muted ? "Unmute cake video" : "Mute cake video"}
        >
          {muted ? "Unmute video" : "Mute video"}
        </button>
      )}
      {step >= 3 && (
        <>
          <span className="cake-finish">Happy Birthday, Nimra ❤️</span>
          <button type="button" className="cake-replay" onClick={onReplay}>
            Replay celebration
          </button>
        </>
      )}
    </div>
  );
}
