# Focus Monk 🧿

Focus Monk is a distraction-free productivity web app that allows users to watch YouTube videos in a focused environment while saving important videos for later. The app helps users eliminate distractions and enter deep work mode.

## 🚀 Features

* 🔐 Google Authentication using Firebase
* 🎥 Play YouTube videos using a URL
* 💾 Save videos to a personal dashboard
* 🗑 Delete saved videos
* 🌙 Dark mode support
* 🖼 Video thumbnail preview for saved videos
* 🔒 Secure Firestore rules for user data

## 🛠 Tech Stack

* **Frontend:** React (Vite), Tailwind CSS
* **Backend:** Firebase Authentication, Firestore
* **Deployment:** Vercel

## ⚙️ How It Works

1. User logs in with Google.
2. Paste a YouTube URL to play the video.
3. Save videos to the dashboard.
4. Saved videos appear as tiles with thumbnails.
5. Users can replay or delete saved videos anytime.

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/focus-monk.git
cd focus-monk
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

## 🔐 Environment Variables

Create a `.env` file and add your Firebase configuration:

```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 🌍 Live Demo

https://your-vercel-link.vercel.app

## 📄 License

This project is open-source and available under the MIT License.
