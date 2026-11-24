# Focus Monk

**One video. Zero detours.**

Focus Monk is a distraction-free way to watch YouTube. Paste a link and you get the player with nothing around it: no sidebar, no comments, no autoplay. A focus timer keeps the session honest, and a personal library holds the videos worth coming back to.

🌍 **Live demo:** https://focus-monk.vercel.app/

![Focus Monk landing page](docs/screenshots/landing.png)

## 📸 Screenshots

### Dashboard

Paste a link, press play, and the video gets the whole stage. The focus timer, session notes and your saved library sit beside it.

| Light | Dark |
| --- | --- |
| ![Dashboard in light mode](docs/screenshots/dashboard-light.png) | ![Dashboard in dark mode](docs/screenshots/dashboard-dark.png) |

### Focus mode

One switch dims and blurs everything except the player.

![Focus mode dims everything but the player](docs/screenshots/focus-mode.png)

### On your phone

The side rail turns into a bottom bar, and every section stacks to fit.

| Landing | Dashboard |
| --- | --- |
| <img src="docs/screenshots/landing-mobile.png" alt="Landing page on a phone" width="300"> | <img src="docs/screenshots/mobile.png" alt="Dashboard on a phone" width="300"> |



## 🚀 Features

* 🔐 **Google sign-in that sticks.** Sign in once with Firebase Authentication and you stay signed in across reloads and browser restarts. Only **Sign out** (in the avatar menu) takes you back to the landing page.
* 🎥 **Play any YouTube link.** Watch, Shorts, Live and `youtu.be` links all work, shown in a clean embed.
* 💾 **Personal library.** Save videos to Firestore with their thumbnail, title and channel, then replay or remove them. Firestore rules keep each library private.
* ⏱ **Focus timer.** Pick a 25 or 50 minute session or a 5 minute break. When a focus session ends, the timer pauses the video for you.
* 🧘 **Focus mode.** Dims everything except the player.
* 📝 **Notes per video.** Notes save automatically as you type and are waiting the next time you open that video.
* 🔥 **Streak and minutes today.** See how long you've focused today and how many days in a row you've shown up.
* 🌙 **Light or dark.** Your choice is remembered between visits.
* 📱 **Responsive.** Works from phone to desktop, with smooth scrolling and scroll-linked animations on the landing page. Animations turn off if your device asks for reduced motion.

> Notes, streak and minutes are stored in your browser (`localStorage`), so they don't sync between devices. Saved videos live in Firestore and follow your account.

## 🛠 Tech Stack

* **Frontend:** React 19 (Vite), React Router, Tailwind CSS v4, [Lenis](https://github.com/darkroomengineering/lenis) for smooth scrolling
* **Backend:** Firebase Authentication (Google), Cloud Firestore
* **Design:** Electric Lavender palette with Bricolage Grotesque, DM Sans and JetBrains Mono
* **Deployment:** Vercel

## ⚙️ How It Works

1. Sign in with Google. The session is kept until you sign out.
2. Paste a YouTube URL and press **Play**.
3. Start the focus timer, and switch on focus mode if you want the rest of the screen dimmed.
4. Hit **Save** to keep the video in your library, and jot notes as you watch.
5. Replay or remove saved videos any time.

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

Create a `.env` file in the project root with your Firebase configuration:

```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGE_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Add `localhost` (and your deployed domain) to **Authorized domains** in Firebase Authentication so Google sign-in works.

## 📁 Project Structure

```
src/
├── App.jsx                 # routes, auth state, theme
├── firebase.js             # Firebase app, auth (persistent), Firestore
├── index.css               # design tokens, animations, Tailwind
└── components/
    ├── Home.jsx            # landing page
    ├── Dashboard.jsx       # player, timer, notes, library
    ├── Videoplayer.jsx     # YouTube embed
    └── Icons.jsx           # inline SVG icons
```

---

Made with ❤️ by **Lovish Aul**
