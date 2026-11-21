import React, { useState, useEffect, useCallback, useRef } from "react";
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
import {
  Logo,
  PlayIcon,
  LinkIcon,
  BookmarkIcon,
  NotesIcon,
  TimerIcon,
  FlameIcon,
  ResetIcon,
  CloseIcon,
  ExpandIcon,
  SunIcon,
  MoonIcon,
  LogoutIcon,
} from "./Icons";

const border = "2.5px solid var(--fm-line)";
const shadow = (n, c = "var(--fm-line)") => `${n}px ${n}px 0 ${c}`;
const THUMB_COLORS = ["#D4FF3A", "#5CF0BE", "#FF6A4D", "#B9A8FF"];
const RING = 502.65;

/* ───────── helpers ───────── */

const extractVideoId = (inputUrl) => {
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/;
  const match = inputUrl.trim().match(regExp);
  return match ? match[1] : null;
};

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
};

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const computeStreak = (days) => {
  const d = new Date();
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (days[dayKey(d)]) {
    streak += 1;
    d.setDate(d.getDate() - 1);
  }
  return streak;
};

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

// Title + channel via YouTube oEmbed, cached per session.
const metaCache = new Map();
const useVideoMeta = (ids) => {
  const [, force] = useState(0);
  const key = ids.join(",");
  useEffect(() => {
    let alive = true;
    ids.forEach((id) => {
      if (!id || metaCache.has(id)) return;
      metaCache.set(id, null);
      fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}&format=json`)
        .then((r) => (r.ok ? r.json() : null))
        .then((m) => {
          metaCache.set(id, m ? { title: m.title, channel: m.author_name } : { title: null, channel: null });
          if (alive) force((n) => n + 1);
        })
        .catch(() => metaCache.set(id, { title: null, channel: null }));
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return (id) => metaCache.get(id) || null;
};

/* ───────── component ───────── */

const Dashboard = ({ setVideoId, videoId, user, darkMode, setDarkMode, handleLogout }) => {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [savedVideos, setSavedVideos] = useState([]);
  const [saving, setSaving] = useState(false);
  const [focus, setFocus] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const iframeRef = useRef(null);
  const playerBoxRef = useRef(null);

  const firstName = (user.displayName || "").split(" ")[0] || "monk";
  const initial = (user.displayName || user.email || "M").charAt(0).toUpperCase();
  const isSaved = savedVideos.some((video) => video.videoId === videoId);
  const metaFor = useVideoMeta([videoId, ...savedVideos.map((v) => v.videoId)].filter(Boolean));
  const current = videoId ? metaFor(videoId) : null;

  /* ── library (Firestore) ── */
  const fetchSavedVideos = useCallback(async () => {
    const q = query(collection(db, "videos"), where("userId", "==", user.uid));
    const querySnapshot = await getDocs(q);
    const videos = querySnapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    setSavedVideos(videos);
  }, [user.uid]);

  useEffect(() => {
    fetchSavedVideos().catch(console.error);
  }, [fetchSavedVideos]);

  const handleSave = async () => {
    if (!videoId || isSaved || saving) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "videos"), {
        userId: user.uid,
        videoId,
        createdAt: serverTimestamp(),
      });
      await fetchSavedVideos();
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = extractVideoId(url);
    if (id) {
      setVideoId(id);
      setUrlError("");
    } else {
      setUrlError("That doesn't look like a YouTube link. Try a watch, Shorts or youtu.be URL.");
    }
  };

  /* ── notes (per user + video, autosaved locally) ── */
  const notesKey = videoId ? `fm:notes:${user.uid}:${videoId}` : null;
  const [notes, setNotes] = useState("");
  useEffect(() => {
    setNotes(notesKey ? readJSON(notesKey, "") : "");
  }, [notesKey]);
  const onNotes = (e) => {
    setNotes(e.target.value);
    if (notesKey) writeJSON(notesKey, e.target.value);
  };

  /* ── focus stats (minutes today + streak) ── */
  const statsKey = `fm:stats:${user.uid}`;
  const [days, setDays] = useState(() => readJSON(statsKey, {}));
  const minutesToday = Math.floor((days[dayKey()] || 0) / 60);
  const streak = computeStreak(days);

  /* ── focus timer ── */
  const [preset, setPreset] = useState(25);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const total = preset * 60;

  const pauseVideo = () => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
      "*"
    );
  };

  useEffect(() => {
    if (!running) return;
    const tick = setInterval(() => {
      setLeft((l) => Math.max(0, l - 1));
      if (preset !== 5) {
        setDays((prev) => {
          const k = dayKey();
          const next = { ...prev, [k]: (prev[k] || 0) + 1 };
          writeJSON(statsKey, next);
          return next;
        });
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [running, preset, statsKey]);

  useEffect(() => {
    if (running && left === 0) {
      setRunning(false);
      if (preset !== 5) pauseVideo();
    }
  }, [left, running, preset]);

  const pickPreset = (m) => {
    setRunning(false);
    setPreset(m);
    setLeft(m * 60);
  };
  const toggleTimer = () => {
    if (running) return setRunning(false);
    if (left === 0) setLeft(total);
    setRunning(true);
  };
  const resetTimer = () => {
    setRunning(false);
    setLeft(total);
  };
  const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  const timerState = left === 0 ? "DONE" : running ? "RUNNING" : "READY";
  const timerBtn = running ? "Pause" : left < total && left > 0 ? "Resume" : "Start session";

  /* ── account menu ── */
  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (!e.target.closest?.("[data-fm-menu]")) setMenuOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const theatre = () => {
    const el = playerBoxRef.current;
    if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
  };

  const dim = { opacity: focus ? 0.25 : 1 };
  const sideDim = {
    opacity: focus ? 0.2 : 1,
    filter: focus ? "blur(2px) saturate(.4)" : "none",
    transform: focus ? "translateX(16px)" : "none",
  };
  const dayLabel = new Date().toLocaleDateString(undefined, { weekday: "long" }).toUpperCase();

  const renderAccountMenu = (placement) => (
    <div data-fm-menu style={{ position: "relative" }}>
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((o) => !o)}
        className="fm-btn fm-display fm-onink"
        style={{ width: 50, height: 50, borderRadius: "50%", background: "var(--fm-coral)", border, boxShadow: shadow(3), fontSize: 20, overflow: "hidden", padding: 0 }}
      >
        {user.photoURL ? (
          <img src={user.photoURL} alt="" referrerPolicy="no-referrer" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          initial
        )}
      </button>
      {menuOpen && (
        <div
          role="menu"
          className="fm-card fm-in"
          style={{
            position: "absolute",
            zIndex: 60,
            width: 250,
            borderRadius: 18,
            boxShadow: shadow(6),
            padding: 8,
            animationDuration: ".35s",
            ...(placement === "rail" ? { left: 64, bottom: 0 } : { right: 0, bottom: 62 }),
          }}
        >
          <div style={{ padding: "10px 12px 12px", borderBottom: border, marginBottom: 6 }}>
            <div style={{ fontWeight: 700 }}>{user.displayName || "Signed in"}</div>
            <div style={{ fontSize: 13, color: "var(--fm-muted)", overflow: "hidden", textOverflow: "ellipsis" }}>{user.email}</div>
          </div>
          <button type="button" role="menuitem" onClick={() => setDarkMode(!darkMode)} style={menuItem}>
            {darkMode ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            {darkMode ? "Light mode" : "Dark mode"}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenuOpen(false);
              handleLogout();
            }}
            style={{ ...menuItem, color: "var(--fm-danger)" }}
          >
            <LogoutIcon />
            Sign out
          </button>
        </div>
      )}
    </div>
  );

  const navItems = [
    { href: "#watch", label: "Watch", icon: <PlayIcon size={22} color="currentColor" /> },
    { href: "#library", label: "Library", icon: <BookmarkIcon /> },
    { href: "#notes", label: "Notes", icon: <NotesIcon /> },
    { href: "#timer", label: "Timer", icon: <TimerIcon /> },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex" }}>
      {/* RAIL (desktop) */}
      <nav
        aria-label="Primary"
        className="fm-dim hidden md:flex"
        style={{ ...dim, position: "sticky", top: 0, height: "100vh", width: 96, flex: "none", boxSizing: "border-box", padding: "20px 14px", borderRight: border, background: "var(--fm-paper)", flexDirection: "column", alignItems: "center", gap: 14, zIndex: 30 }}
      >
        <a href="#watch" aria-label="Focus Monk" style={{ marginBottom: 14 }}>
          <Logo size={48} />
        </a>
        {navItems.map((n, i) => (
          <a
            key={n.href}
            href={n.href}
            aria-label={n.label}
            title={n.label}
            aria-current={i === 0 ? "page" : undefined}
            className="fm-btn"
            style={{ width: 56, height: 56, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, color: i === 0 ? "#0B0B0F" : "var(--fm-fg)", ...(i === 0 ? { background: "var(--fm-acid)", border, boxShadow: shadow(3) } : {}) }}
          >
            {n.icon}
          </a>
        ))}
        <div style={{ flex: 1 }} />
        {renderAccountMenu("rail")}
      </nav>

      {/* CONTENT */}
      <div style={{ flex: 1, minWidth: 0, boxSizing: "border-box", padding: "28px clamp(16px, 3vw, 40px) 40px", display: "flex", flexDirection: "column", gap: 26 }} className="pb-28 md:pb-10">
        {/* header */}
        <div className="fm-in" style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
          <div className="fm-dim" style={{ ...dim, display: "flex", alignItems: "center", gap: 14 }}>
            <span className="md:hidden"><Logo size={40} /></span>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="fm-mono" style={{ fontSize: 13, color: "var(--fm-muted)" }}>{dayLabel} SESSION</span>
              <h1 className="fm-display" style={{ margin: 0, fontSize: "clamp(28px, 3.4vw, 44px)", letterSpacing: "-0.03em", lineHeight: 1 }}>
                {greeting()}, {firstName}.
              </h1>
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
            <span className="fm-dim fm-card fm-mono" style={{ ...dim, ...chip }}>
              <FlameIcon />
              {streak}-DAY STREAK
            </span>
            <span className="fm-dim fm-card fm-mono" style={{ ...dim, ...chip }}>{minutesToday} MIN TODAY</span>
            <button
              type="button"
              onClick={() => setFocus((f) => !f)}
              aria-pressed={focus}
              className="fm-btn"
              style={{ minHeight: 48, display: "flex", alignItems: "center", gap: 12, padding: "0 8px 0 16px", background: focus ? "#0B0B0F" : "var(--fm-paper)", color: focus ? "#FFFFFF" : "var(--fm-fg)", border, borderRadius: 14, boxShadow: shadow(4), fontFamily: "var(--fm-body)", fontWeight: 700, fontSize: 16 }}
            >
              Focus mode
              <span aria-hidden="true" style={{ width: 52, height: 30, boxSizing: "border-box", borderRadius: 999, background: focus ? "var(--fm-acid)" : "var(--fm-bg)", border: "2.5px solid #0B0B0F", padding: 2, display: "flex" }}>
                <span className="fm-knob" style={{ width: 21, height: 21, borderRadius: "50%", background: "#FFFFFF", border: "2px solid #0B0B0F", boxSizing: "border-box", transform: focus ? "translateX(21px)" : "none" }} />
              </span>
            </button>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "flex-start" }}>
          {/* player column */}
          <section id="watch" style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 22, scrollMarginTop: 20 }}>
            <form className="fm-in fm-d1" onSubmit={handleSubmit} style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <label htmlFor="fm-url" className="fm-sr">YouTube URL</label>
              <div className="fm-card" style={{ flex: "1 1 300px", display: "flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 16px", borderRadius: 16, boxShadow: shadow(4), boxSizing: "border-box" }}>
                <LinkIcon />
                <input
                  id="fm-url"
                  type="text"
                  inputMode="url"
                  autoComplete="off"
                  placeholder="Paste a YouTube link…"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  aria-invalid={!!urlError}
                  aria-describedby={urlError ? "fm-url-err" : undefined}
                  style={{ flex: 1, minWidth: 0, height: 50, border: 0, outline: "none", background: "transparent", fontFamily: "var(--fm-mono)", fontSize: 15, color: "var(--fm-fg)" }}
                />
              </div>
              <button type="submit" className="fm-btn" style={{ minHeight: 56, padding: "0 26px", background: "var(--fm-cobalt)", color: "#FFFFFF", border, borderRadius: 16, boxShadow: shadow(4), fontFamily: "var(--fm-body)", fontWeight: 700, fontSize: 17 }}>
                Play
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={!videoId || isSaved || saving}
                className="fm-btn fm-onink"
                style={{ minHeight: 56, padding: "0 20px", display: "flex", alignItems: "center", gap: 8, background: isSaved ? "var(--fm-mint)" : "#FFFFFF", border, borderRadius: 16, boxShadow: shadow(4), fontFamily: "var(--fm-body)", fontWeight: 700, fontSize: 17 }}
              >
                <BookmarkIcon size={18} strokeWidth={2.4} filled={isSaved} />
                {isSaved ? "Saved" : saving ? "Saving…" : "Save"}
              </button>
              {urlError && (
                <p id="fm-url-err" role="alert" className="fm-mono" style={{ flexBasis: "100%", margin: 0, fontSize: 13, color: "var(--fm-coral)" }}>
                  {urlError}
                </p>
              )}
            </form>

            <div
              ref={playerBoxRef}
              className="fm-in fm-d2 fm-card fm-dim"
              style={{ borderRadius: 24, overflow: "hidden", boxShadow: focus ? shadow(14, "var(--fm-cobalt)") : shadow(8) }}
            >
              <VideoPlayer videoId={videoId} ref={iframeRef} />
              <div style={{ padding: "18px 22px", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ minWidth: 0, flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
                  <span className="fm-mono" style={{ fontSize: 12, color: "var(--fm-cobalt)" }}>{videoId ? "NOW PLAYING" : "READY WHEN YOU ARE"}</span>
                  <h2 className="fm-display" style={{ margin: 0, fontSize: 26, letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                    {videoId ? current?.title || "Loading title…" : "Nothing playing yet"}
                  </h2>
                  {videoId && <span style={{ fontSize: 15, color: "var(--fm-muted)" }}>{current?.channel || videoId}</span>}
                </div>
                <button type="button" onClick={theatre} disabled={!videoId} aria-label="Theatre mode" className="fm-btn" style={{ width: 50, height: 50, borderRadius: 14, background: "var(--fm-bg)", color: "var(--fm-fg)", border, boxShadow: shadow(3), display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ExpandIcon />
                </button>
              </div>
            </div>

            <div
              id="notes"
              className="fm-in fm-d3 fm-dim fm-onink"
              style={{ ...dim, filter: focus ? "blur(2px) saturate(.4)" : "none", background: "var(--fm-mint)", border, borderRadius: 22, boxShadow: shadow(6), padding: 22, display: "flex", flexDirection: "column", gap: 12, scrollMarginTop: 20 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <label htmlFor="fm-notes" className="fm-display" style={{ fontSize: 22 }}>Session notes</label>
                <span className="fm-mono" style={{ fontSize: 12 }}>{videoId ? (notes ? "AUTOSAVED" : "NOTES FOR THIS VIDEO") : "PLAY A VIDEO FIRST"}</span>
              </div>
              <textarea
                id="fm-notes"
                rows={3}
                disabled={!videoId}
                value={notes}
                onChange={onNotes}
                placeholder="What's the one idea worth keeping?"
                style={{ width: "100%", boxSizing: "border-box", resize: "vertical", padding: 14, border: "2.5px solid #0B0B0F", borderRadius: 14, background: "#FFFFFF", fontFamily: "var(--fm-body)", fontSize: 16, lineHeight: 1.5, color: "#0B0B0F", outline: "none" }}
              />
            </div>
          </section>

          {/* side column */}
          <aside className="fm-dim" style={{ ...sideDim, flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 26 }}>
            {/* timer */}
            <div id="timer" className="fm-in fm-d2" style={{ background: "#0B0B0F", color: "#FFFFFF", border, borderRadius: 24, boxShadow: shadow(6, "var(--fm-cobalt)"), padding: 22, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, scrollMarginTop: 20 }}>
              <div style={{ alignSelf: "stretch", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 className="fm-display" style={{ margin: 0, fontSize: 22 }}>Focus timer</h2>
                <span className="fm-mono" style={{ padding: "5px 10px", borderRadius: 8, background: left === 0 ? "var(--fm-coral)" : running ? "var(--fm-acid)" : "#EEE8FF", color: "#0B0B0F", fontSize: 12 }}>{timerState}</span>
              </div>
              <div style={{ position: "relative", width: 200, height: 200 }}>
                <svg width="200" height="200" viewBox="0 0 200 200" aria-hidden="true" style={{ transform: "rotate(-90deg)" }}>
                  <circle cx="100" cy="100" r="80" fill="none" stroke="#2B2840" strokeWidth="16" />
                  <circle className="fm-ring" cx="100" cy="100" r="80" fill="none" stroke="#D4FF3A" strokeWidth="16" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING * (1 - left / total)} />
                </svg>
                <span aria-live="off" className="fm-display" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 46, fontVariantNumeric: "tabular-nums" }}>{clock}</span>
              </div>
              <div style={{ alignSelf: "stretch", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
                {[25, 50, 5].map((m) => {
                  const on = preset === m;
                  return (
                    <button key={m} type="button" onClick={() => pickPreset(m)} aria-pressed={on} className="fm-btn fm-mono" style={{ minHeight: 44, borderRadius: 12, background: on ? "#EEE8FF" : "#0B0B0F", color: on ? "#0B0B0F" : "#EEE8FF", border: "2px solid #EEE8FF", fontSize: 13 }}>
                      {m === 5 ? "BREAK" : `${m}M`}
                    </button>
                  );
                })}
              </div>
              <div style={{ alignSelf: "stretch", display: "flex", gap: 10 }}>
                <button type="button" onClick={toggleTimer} className="fm-btn" style={{ flex: 1, minHeight: 52, borderRadius: 14, background: "var(--fm-acid)", color: "#0B0B0F", border: "2.5px solid #0B0B0F", fontFamily: "var(--fm-body)", fontWeight: 700, fontSize: 17 }}>
                  {timerBtn}
                </button>
                <button type="button" onClick={resetTimer} aria-label="Reset timer" className="fm-btn" style={{ width: 52, minHeight: 52, borderRadius: 14, background: "#FFFFFF", border: "2.5px solid #0B0B0F", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ResetIcon />
                </button>
              </div>
            </div>

            {/* library */}
            <div id="library" className="fm-in fm-d3" style={{ display: "flex", flexDirection: "column", gap: 14, scrollMarginTop: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h2 className="fm-display" style={{ margin: 0, fontSize: 26, letterSpacing: "-0.02em" }}>Library</h2>
                <span className="fm-mono" style={{ fontSize: 13 }}>{savedVideos.length} SAVED</span>
              </div>
              {savedVideos.length === 0 && (
                <div className="fm-card" style={{ borderRadius: 16, padding: 18, borderStyle: "dashed", fontSize: 15, color: "var(--fm-muted)" }}>
                  No saved videos yet. Play something worth keeping and hit <b>Save</b>.
                </div>
              )}
              {savedVideos.map((video, i) => {
                const picked = video.videoId === videoId;
                const meta = metaFor(video.videoId);
                const title = meta?.title || `Video ${i + 1}`;
                return (
                  <div
                    key={video.id}
                    className="fm-row"
                    style={{ display: "flex", alignItems: "stretch", background: picked ? "var(--fm-acid)" : "var(--fm-paper)", color: picked ? "#0B0B0F" : "var(--fm-fg)", border, borderRadius: 16, boxShadow: picked ? shadow(5) : shadow(3), overflow: "hidden" }}
                  >
                    <button
                      type="button"
                      onClick={() => setVideoId(video.videoId)}
                      aria-current={picked ? "true" : undefined}
                      style={{ flex: 1, minWidth: 0, display: "flex", gap: 12, alignItems: "center", padding: 10, background: "transparent", border: 0, textAlign: "left", cursor: "pointer", fontFamily: "var(--fm-body)", color: "inherit" }}
                    >
                      <span style={{ flex: "none", width: 92, aspectRatio: "16 / 9", borderRadius: 10, background: THUMB_COLORS[i % THUMB_COLORS.length], border: "2px solid #0B0B0F", overflow: "hidden", position: "relative" }}>
                        <img src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      </span>
                      <span style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 3 }}>
                        <span style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</span>
                        <span style={{ fontSize: 13, opacity: 0.8 }}>{meta?.channel || video.videoId}</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${title}`}
                      onClick={() => handleDelete(video.id)}
                      style={{ flex: "none", width: 48, background: "transparent", border: 0, borderLeft: border, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "inherit" }}
                    >
                      <CloseIcon />
                    </button>
                  </div>
                );
              })}
            </div>
          </aside>
        </div>

        <footer className="fm-mono" style={{ fontSize: 13, fontWeight: 500, color: "var(--fm-muted)", paddingTop: 8 }}>
          Made by Lovish Aul
        </footer>
      </div>

      {/* BOTTOM NAV (mobile) */}
      <nav
        aria-label="Primary mobile"
        className="grid md:hidden fm-card"
        style={{ position: "fixed", left: 14, right: 14, bottom: 16, zIndex: 40, gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 6, padding: 6, borderRadius: 20, boxShadow: shadow(4), alignItems: "center" }}
      >
        {navItems.map((n, i) => (
          <a key={n.href} href={n.href} aria-label={n.label} style={{ minHeight: 52, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 14, color: i === 0 ? "#0B0B0F" : "var(--fm-fg)", ...(i === 0 ? { background: "var(--fm-acid)", border: "2px solid #0B0B0F" } : {}) }}>
            {n.icon}
          </a>
        ))}
        <div style={{ display: "flex", justifyContent: "center" }}>
          {renderAccountMenu("bottom")}
        </div>
      </nav>
    </div>
  );
};

const chip = { minHeight: 44, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8, padding: "0 14px", borderRadius: 12, fontSize: 13 };
const menuItem = { width: "100%", minHeight: 44, display: "flex", alignItems: "center", gap: 10, padding: "0 12px", background: "transparent", border: 0, borderRadius: 10, cursor: "pointer", fontFamily: "var(--fm-body)", fontWeight: 700, fontSize: 15, color: "inherit", textAlign: "left" };

export default Dashboard;
