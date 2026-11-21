import React, { forwardRef } from "react";
import { PlayIcon } from "./Icons";

// YouTube embed. `enablejsapi` lets the focus timer pause the video when a
// session ends; `rel=0` keeps end-screen suggestions to the same channel.
const VideoPlayer = forwardRef(({ videoId }, ref) => {
  if (!videoId) {
    return (
      <div style={{ aspectRatio: "16 / 9", background: "#0B0B0F", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, position: "relative" }}>
        <div style={{ width: 92, height: 92, borderRadius: 26, background: "var(--fm-acid)", border: "2.5px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <PlayIcon size={36} />
        </div>
        <span className="fm-mono" style={{ color: "#EEE8FF", fontSize: 13, fontWeight: 500, textAlign: "center", padding: "0 16px" }}>
          [ paste a link above — your video, nothing else ]
        </span>
      </div>
    );
  }

  const origin = encodeURIComponent(window.location.origin);
  return (
    <div style={{ aspectRatio: "16 / 9", background: "#0B0B0F" }}>
      <iframe
        ref={ref}
        key={videoId}
        style={{ width: "100%", height: "100%", border: 0, display: "block" }}
        src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&enablejsapi=1&origin=${origin}`}
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
});

VideoPlayer.displayName = "VideoPlayer";

export default VideoPlayer;
