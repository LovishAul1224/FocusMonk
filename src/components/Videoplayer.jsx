import React from "react";

const VideoPlayer = ({ videoId }) => {
  if (!videoId) {
    return (
      <div className="mt-10 text-gray-500 dark:text-gray-400">
        No video selected
      </div>
    );
  }

  return (
    <div className="mt-10 w-full max-w-3xl aspect-video">
      <iframe
        className="w-full h-full rounded-xl shadow-lg"
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoPlayer;