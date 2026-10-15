"use client";

import { useEffect, useRef, useState } from "react";
import { theme } from "@/lib/theme";

/**
 * Plays a video with no sound and no way to turn it on: the file itself has no audio track,
 * the element is always muted, and there are no native controls (they include a volume button).
 * Only a custom play/pause toggle is exposed.
 */
export function SilentVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // Autoplay unless the viewer prefers reduced motion.
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div style={{ position: "relative", borderRadius: 18, overflow: "hidden", background: theme.ink, boxShadow: "0 24px 60px rgba(10,16,51,0.25)" }}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        disablePictureInPicture
        disableRemotePlayback
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => {
          // Guard against unmuting via devtools or browser menus.
          e.currentTarget.muted = true;
        }}
        onContextMenu={(e) => e.preventDefault()}
        onClick={toggle}
        style={{ display: "block", width: "100%", height: "auto", aspectRatio: "1920 / 1206", cursor: "pointer" }}
      />
      <button
        type="button"
        className="press"
        onClick={toggle}
        aria-label={playing ? "Pausar video" : "Reproducir video"}
        style={{
          position: "absolute",
          left: 16,
          bottom: 16,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: 0,
          background: "rgba(10,16,51,0.75)",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {playing ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
    </div>
  );
}
