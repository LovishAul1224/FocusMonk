import React, { useState, useEffect } from "react";
import VideoPlayer from "./Videoplayer";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

const Dashboard = ({ setVideoId, videoId, user }) => {
  const [url, setUrl] = useState("");
  const [savedVideos, setSavedVideos] = useState([]);

  const isSaved = savedVideos.some((video) => video.videoId === videoId);

  const handleSave = async () => {
    if (!videoId || !user) return;

    if (isSaved) {
      alert("This video is already saved!");
      return;
    }

    try {
      await addDoc(collection(db, "videos"), {
        userId: user.uid,
        videoId: videoId,
        createdAt: serverTimestamp(),
      });

      fetchSavedVideos();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "videos", id));

      setSavedVideos((prev) => prev.filter((video) => video.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchSavedVideos = async () => {
    if (!user) return;

    const q = query(collection(db, "videos"), where("userId", "==", user.uid));

    const querySnapshot = await getDocs(q);

    const videos = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setSavedVideos(videos);
  };

  useEffect(() => {
    fetchSavedVideos();
  }, [user]);

  const extractVideoId = (inputUrl) => {
    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^&\n?#]+)/;

    const match = inputUrl.match(regExp);
    return match ? match[1] : null;
  };

  const handleSubmit = () => {
    const id = extractVideoId(url);

    if (id) {
      setVideoId(id);
    } else {
      alert("Invalid YouTube URL");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* MAIN CONTENT */}
      <div className="flex flex-1 p-6 gap-10">
        {/* LEFT SIDE */}
        <div className="flex flex-col items-center flex-1">
          <h1 className="text-4xl font-bold mb-10">Welcome to Dashboard 🚀</h1>

          <div className="flex gap-4 mb-6">
            <input
              className="px-4 py-2 border rounded-lg w-80"
              type="text"
              placeholder="Paste YouTube URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />

            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Play
            </button>

            <button
              onClick={handleSave}
              disabled={!videoId||isSaved}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
            >
              {isSaved ? "Saved" : "Save"}
            </button>
          </div>

          <VideoPlayer videoId={videoId} />
        </div>

        {/* RIGHT SIDE */}
        <div className="w-72">
          <h2 className="text-2xl font-semibold mb-6">Saved Videos</h2>

          <div className="flex flex-col gap-4">
            {savedVideos.length === 0 && (
              <p className="text-gray-500">No saved videos yet</p>
            )}

            {savedVideos.map((video, index) => (
              <div
                key={video.id}
                className="p-4 border rounded-xl flex justify-between items-center hover:bg-gray-100 transition"
              >
                {/* Play video */}
                <div
                  onClick={() => setVideoId(video.videoId)}
                  className="cursor-pointer"
                >
                  {/* <img
                    src={`https://img.youtube.com/vi/${video.videoId}/0.jpg`}
                    className="w-20 rounded-lg"
                  /> */}
                  <p className="font-semibold">Video {index + 1}</p>

                  <p className="text-sm text-gray-500 truncate">
                    {video.videoId}
                  </p>
                </div>

                {/* Delete button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(video.id);
                  }}
                  className="text-red-500 hover:text-red-700 font-bold"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="text-center py-4 text-gray-500 text-sm border-t">
        Made with <span className="text-red-500">♥</span> by
        <span className="font-semibold ml-1"> Lovish Aul</span>
      </footer>
    </div>
  );
};

export default Dashboard;
