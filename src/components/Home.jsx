import React, { useEffect, useMemo, useRef, useState } from "react";
import { ReactLenis } from "lenis/react";
import {
  Logo,
  PlayIcon,
  LinkIcon,
  BookmarkIcon,
  NotesIcon,
  FlameIcon,
  SunIcon,
  MoonIcon,
  GoogleIcon,
} from "./Icons";

const ink = "var(--fm-line)";
const border = `2.5px solid ${ink}`;
const shadow = (n, c = ink) => `${n}px ${n}px 0 ${c}`;
const wrap = { maxWidth: 1180, margin: "0 auto", paddingLeft: 24, paddingRight: 24 };

const Home = ({ darkMode, setDarkMode, handleLogin, loggingIn }) => {
  const reduceMotion = useMemo(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const page = (
    <div style={{ minHeight: "100vh", overflowX: "clip" }}>
      {/* scroll progress */}
      <div
        aria-hidden="true"
        className="fm-progress"
        style={{ position: "fixed", left: 0, top: 0, right: 0, height: 6, background: "var(--fm-cobalt)", transformOrigin: "0 50%", zIndex: 50 }}
      />

      {/* floating nav */}
      <header style={{ position: "sticky", top: 16, zIndex: 40, padding: "16px 20px 0" }}>
        <nav
          className="fm-card"
          style={{ maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between", padding: "10px 10px 10px 18px", borderRadius: 18, boxShadow: shadow(5) }}
        >
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "inherit" }}>
            <Logo />
            <span className="fm-display" style={{ fontSize: 21, letterSpacing: "-0.02em" }}>focus monk</span>
          </a>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
            <a href="#how" className="hidden sm:flex" style={navLink}>How it works</a>
            <a href="#features" className="hidden sm:flex" style={navLink}>Features</a>
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="fm-btn"
              style={{ width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 12, background: "var(--fm-bg)", color: "var(--fm-fg)", border }}
            >
              {darkMode ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              type="button"
              onClick={handleLogin}
              disabled={loggingIn}
              className="fm-btn fm-onink"
              style={{ minHeight: 44, padding: "0 18px", background: "var(--fm-acid)", border, borderRadius: 12, boxShadow: shadow(4), fontWeight: 700, fontSize: 16, fontFamily: "var(--fm-body)" }}
            >
              Sign in
            </button>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" style={{ ...wrap, paddingTop: 96, paddingBottom: 120, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 30, position: "relative" }}>
        <span className="fm-w fm-card fm-mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 999, fontSize: 13 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--fm-mint)", border: "2px solid #0B0B0F" }} />
          MONK MODE · ON
        </span>
        <h1 className="fm-display" style={{ margin: 0, fontSize: "clamp(52px, 9vw, 132px)", lineHeight: 0.92, letterSpacing: "-0.045em", maxWidth: 1100 }}>
          <span className="fm-w fm-d1">One</span> <span className="fm-w fm-d2">video.</span>
          <br />
          <span className="fm-w fm-d3" style={{ background: "var(--fm-cobalt)", color: "#FFFFFF", padding: "0 0.18em 0.06em", border: "3px solid #0B0B0F", borderRadius: "0.2em", boxShadow: "8px 8px 0 #0B0B0F" }}>Zero</span>{" "}
          <span className="fm-w fm-d4">detours.</span>
        </h1>
        <p className="fm-w fm-d5" style={{ margin: 0, fontSize: 21, lineHeight: 1.5, maxWidth: 600, color: "var(--fm-muted)" }}>
          Focus Monk strips YouTube down to the player. No sidebar, no comments, no autoplay — just the lesson you opened it for, plus a timer to keep you honest.
        </p>
        <div className="fm-w fm-d6" style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
          <button
            type="button"
            onClick={handleLogin}
            disabled={loggingIn}
            className="fm-btn fm-btn-big"
            style={{ minHeight: 62, display: "flex", alignItems: "center", gap: 12, padding: "0 28px", background: "var(--fm-cobalt)", color: "#FFFFFF", border, borderRadius: 16, boxShadow: shadow(6), fontWeight: 700, fontSize: 18, fontFamily: "var(--fm-body)" }}
          >
            <GoogleIcon />
            {loggingIn ? "Opening Google…" : "Continue with Google"}
          </button>
          <a
            href="#how"
            className="fm-btn fm-btn-big fm-card"
            style={{ minHeight: 62, boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 26px", borderRadius: 16, boxShadow: shadow(6), fontWeight: 700, fontSize: 18, textDecoration: "none" }}
          >
            See how it works
          </a>
        </div>

        {/* floating stickers */}
        <div aria-hidden="true" className="fm-bob hidden md:block" style={{ position: "absolute", left: "2%", top: 150 }}>
          <div className="fm-display fm-onink" style={{ ...sticker, background: "var(--fm-coral)", transform: "rotate(-8deg)" }}>no autoplay</div>
        </div>
        <div aria-hidden="true" className="fm-bob2 hidden md:block" style={{ position: "absolute", right: "3%", top: 120 }}>
          <div className="fm-display fm-onink" style={{ ...sticker, background: "var(--fm-mint)", transform: "rotate(7deg)" }}>zero shorts</div>
        </div>
      </section>

      {/* PLAYER SHOWCASE */}
      <section style={{ ...wrap, paddingBottom: 120 }}>
        <div className="fm-pop fm-card" style={{ borderRadius: 28, boxShadow: shadow(14), overflow: "hidden" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", padding: "14px 16px", borderBottom: border }}>
            <div className="fm-mono" style={{ flex: "1 1 280px", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", minHeight: 48, background: "var(--fm-bg)", border, borderRadius: 12, fontSize: 14, fontWeight: 500 }}>
              <LinkIcon size={16} />
              youtu.be/aqz-KE-bpKQ
            </div>
            <span style={{ minHeight: 48, display: "flex", alignItems: "center", padding: "0 18px", background: "#0B0B0F", color: "#FFFFFF", borderRadius: 12, fontWeight: 700 }}>Play</span>
            <span className="fm-mono fm-onink" style={{ minHeight: 48, display: "flex", alignItems: "center", padding: "0 16px", background: "var(--fm-acid)", border, borderRadius: 12, fontSize: 14 }}>24:13 LEFT</span>
          </div>
          <ShowcaseVideo reduceMotion={reduceMotion} />
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: "#0B0B0F", borderTop: "2.5px solid #0B0B0F", borderBottom: "2.5px solid #0B0B0F", overflow: "hidden", transform: "rotate(-1.5deg)", margin: "0 -20px" }}>
        <div className="fm-marquee fm-display" style={{ display: "flex", width: "max-content", gap: 40, padding: "22px 0", fontSize: 34, color: "var(--fm-acid)", whiteSpace: "nowrap" }}>
          {[0, 1].map((k) =>
            ["no recommendations", "no comments", "no autoplay", "just the video"].map((t) => (
              <React.Fragment key={`${k}-${t}`}>
                <span aria-hidden={k === 1 ? "true" : undefined}>{t}</span>
                <span aria-hidden="true" style={{ color: "var(--fm-coral)" }}>●</span>
              </React.Fragment>
            ))
          )}
        </div>
      </div>

      {/* STATEMENT */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "160px 24px 120px" }}>
        <p className="fm-reveal fm-mono" style={{ margin: "0 0 18px", fontSize: 14, color: "var(--fm-cobalt)" }}>THE PROBLEM</p>
        <h2 className="fm-display" style={{ margin: 0, fontSize: "clamp(34px, 4.8vw, 64px)", lineHeight: 1.08, letterSpacing: "-0.03em" }}>
          <span className="fm-reveal" style={{ display: "block" }}>You open YouTube for one tutorial.</span>
          <span className="fm-reveal" style={{ display: "block", color: "var(--fm-soft)" }}>Forty minutes later you're watching</span>
          <span className="fm-reveal" style={{ display: "block", color: "var(--fm-soft)" }}>someone restore a rusty knife.</span>
          <span className="fm-reveal" style={{ display: "block" }}>Focus Monk closes that door.</span>
        </h2>
      </section>

      {/* HOW IT WORKS: sticky stacking cards */}
      <section id="how" style={{ ...wrap, paddingBottom: 140, scrollMarginTop: 110 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 48 }}>
          <h2 className="fm-reveal fm-display" style={{ margin: 0, fontSize: "clamp(40px, 5.5vw, 76px)", letterSpacing: "-0.035em", lineHeight: 0.95 }}>
            Three steps.
            <br />
            Then deep work.
          </h2>
          <p className="fm-reveal fm-mono" style={{ margin: 0, fontSize: 14 }}>SCROLL — THE CARDS STACK</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          <StepCard top={120} bg="var(--fm-cobalt)" fg="#FFFFFF" step="01" title="Sign in with Google" body="One tap. Your library is tied to your account and protected by Firestore rules — only you can read it. You stay signed in until you sign out.">
            <div style={{ ...stepArt, borderRadius: "50%", background: "#FFFFFF", border: "2.5px solid #0B0B0F", boxShadow: "8px 8px 0 #0B0B0F" }}>
              <svg width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#0B0B0F" strokeWidth="2"><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
            </div>
          </StepCard>
          <StepCard top={150} bg="var(--fm-acid)" fg="#0B0B0F" step="02" title="Paste a link, press play" body="Watch, Shorts and youtu.be links all work. The video gets the whole stage — nothing queued up next to it.">
            <div style={{ ...stepArt, borderRadius: 40, background: "#0B0B0F", boxShadow: "8px 8px 0 #2F4BFF" }}>
              <PlayIcon size={90} color="#D4FF3A" />
            </div>
          </StepCard>
          <StepCard top={180} bg="var(--fm-coral)" fg="#0B0B0F" step="03" title="Save what's worth it" body="Keep a short library with thumbnails and titles. Replay it, add notes, or clear it out when you're done.">
            <div style={{ ...stepArt, borderRadius: 28, background: "#FFFFFF", border: "2.5px solid #0B0B0F", boxShadow: "8px 8px 0 #0B0B0F", transform: "rotate(-6deg)", color: "#0B0B0F" }}>
              <BookmarkIcon size={90} strokeWidth={2} />
            </div>
          </StepCard>
        </div>
      </section>

      {/* FEATURES BENTO */}
      <section id="features" style={{ ...wrap, paddingTop: 40, paddingBottom: 140, scrollMarginTop: 110 }}>
        <h2 className="fm-reveal fm-display" style={{ margin: "0 0 48px", fontSize: "clamp(40px, 5.5vw, 76px)", letterSpacing: "-0.035em", lineHeight: 0.95 }}>
          Built for the
          <br />
          long session.
        </h2>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="fm-pop fm-lift md:col-span-2" style={{ minHeight: 300, boxSizing: "border-box", padding: 36, background: "#0B0B0F", color: "#FFFFFF", border, borderRadius: 24, boxShadow: shadow(7, "var(--fm-cobalt)"), display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 280px", display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="fm-mono" style={{ fontSize: 13, color: "var(--fm-acid)" }}>FOCUS TIMER</span>
              <h3 className="fm-display" style={{ margin: 0, fontSize: 40, letterSpacing: "-0.03em", lineHeight: 1 }}>25 minutes, then a real break.</h3>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.5, color: "#D9D4F2" }}>The timer runs beside the video and pauses it when the session ends.</p>
            </div>
            <div aria-hidden="true" style={{ position: "relative", width: 200, height: 200 }}>
              <svg className="fm-spin" width="200" height="200" viewBox="0 0 200 200" style={{ position: "absolute", inset: 0 }}>
                <circle cx="100" cy="100" r="86" fill="none" stroke="#2B2840" strokeWidth="14" />
                <circle cx="100" cy="100" r="86" fill="none" stroke="#D4FF3A" strokeWidth="14" strokeLinecap="round" strokeDasharray="540" strokeDashoffset="190" />
              </svg>
              <span className="fm-display" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>25:00</span>
            </div>
          </div>
          <Feature bg="var(--fm-mint)" icon={<NotesIcon size={52} strokeWidth={2.2} />} title="Notes per video" body="Capture the idea while it's fresh. It's waiting next time you hit play." />
          <Feature bg="var(--fm-paper)" fg="var(--fm-fg)" icon={<BookmarkIcon size={52} strokeWidth={2.2} />} title="A library, not a feed" body="Thumbnails and titles for every save. No algorithm sneaks anything in." />
          <Feature bg="var(--fm-coral)" icon={<FlameIcon size={52} />} title="Daily streak" body="See minutes focused today and how many days in a row you've shown up." />
          <div className="fm-pop fm-lift fm-card md:col-span-2 lg:col-span-1" style={{ minHeight: 220, boxSizing: "border-box", padding: 32, borderRadius: 24, boxShadow: shadow(7), display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: 10 }}>
              <h3 className="fm-display" style={{ margin: 0, fontSize: 32, letterSpacing: "-0.02em" }}>Light or dark, your call</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>Late-night study? Flip to dark. The choice sticks between visits.</p>
            </div>
            <div role="group" aria-label="Theme" style={{ display: "flex", padding: 6, gap: 6, background: "var(--fm-bg)", border, borderRadius: 16 }}>
              <button type="button" aria-label="Light mode" aria-pressed={!darkMode} onClick={() => setDarkMode(false)} className="fm-btn" style={{ ...themeBtn, background: !darkMode ? "#FFFFFF" : "transparent", color: !darkMode ? "#0B0B0F" : "var(--fm-fg)", border: !darkMode ? "2.5px solid #0B0B0F" : "2.5px solid transparent" }}>
                <SunIcon size={22} />
              </button>
              <button type="button" aria-label="Dark mode" aria-pressed={darkMode} onClick={() => setDarkMode(true)} className="fm-btn" style={{ ...themeBtn, background: darkMode ? "#0B0B0F" : "transparent", color: darkMode ? "#FFFFFF" : "var(--fm-fg)", border: "2.5px solid transparent" }}>
                <MoonIcon size={22} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ ...wrap, paddingBottom: 100 }}>
        <div className="fm-pop" style={{ background: "var(--fm-cobalt)", color: "#FFFFFF", border, borderRadius: 32, boxShadow: shadow(14), padding: "clamp(36px, 7vw, 96px) clamp(24px, 5vw, 64px)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 30 }}>
          <h2 className="fm-display" style={{ margin: 0, fontSize: "clamp(40px, 6.5vw, 96px)", letterSpacing: "-0.04em", lineHeight: 0.95 }}>Close the other tabs.</h2>
          <p style={{ margin: 0, fontSize: 20, maxWidth: 520, lineHeight: 1.5 }}>Free to use. Sign in with Google and start your first session in under a minute.</p>
          <button
            type="button"
            onClick={handleLogin}
            disabled={loggingIn}
            className="fm-btn fm-btn-big fm-onink"
            style={{ minHeight: 64, padding: "0 34px", background: "var(--fm-acid)", border: "2.5px solid #0B0B0F", borderRadius: 16, boxShadow: "6px 6px 0 #0B0B0F", fontWeight: 700, fontSize: 19, fontFamily: "var(--fm-body)" }}
          >
            Enter Focus Mode
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "2.5px solid #0B0B0F", background: "#0B0B0F", color: "#EEE8FF", overflow: "hidden" }}>
        <div className="fm-mono" style={{ ...wrap, paddingTop: 40, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", fontSize: 14, fontWeight: 500 }}>
          <span>Made by Lovish Aul</span>
          <a href="#top" style={{ color: "var(--fm-acid)" }}>Back to top ↑</a>
        </div>
        <div aria-hidden="true" className="fm-reveal fm-display" style={{ fontSize: "clamp(64px, 15.5vw, 230px)", letterSpacing: "-0.06em", lineHeight: 0.82, textAlign: "center", padding: "30px 0 0", whiteSpace: "nowrap" }}>
          focus monk
        </div>
      </footer>
    </div>
  );

  if (reduceMotion) return page;
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: { offset: -100 } }}>
      {page}
    </ReactLenis>
  );
};

const navLink = { minHeight: 44, alignItems: "center", padding: "0 14px", borderRadius: 12, textDecoration: "none", fontWeight: 500, color: "inherit" };
const sticker = { padding: "12px 16px", border: "2.5px solid #0B0B0F", borderRadius: 14, boxShadow: "4px 4px 0 #0B0B0F", fontSize: 17 };
const stepArt = { justifySelf: "center", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" };
const themeBtn = { width: 64, height: 52, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center" };

// Product walkthrough in the landing showcase: plays muted and looping while
// it's on screen; the viewer can turn the music on or pause it.
const ShowcaseVideo = ({ reduceMotion }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduceMotion]);

  const togglePlay = () => {
    const v = ref.current;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };
  const toggleSound = () => {
    const v = ref.current;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    }
  };

  const ctrl = { position: "absolute", minHeight: 44, minWidth: 44, justifyContent: "center", display: "flex", alignItems: "center", gap: 8, padding: "0 12px", borderRadius: 12, border: "2.5px solid #0B0B0F", boxShadow: "3px 3px 0 #0B0B0F", fontFamily: "var(--fm-mono)", fontWeight: 700, fontSize: 13 };

  return (
    <div style={{ aspectRatio: "16 / 9", background: "#0B0B0F", position: "relative" }}>
      <video
        ref={ref}
        src="/media/focus-monk-demo.mp4"
        poster="/media/focus-monk-demo-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Focus Monk walkthrough: playing a video, saving it, the focus timer and focus mode"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
        onClick={togglePlay}
        style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", cursor: "pointer" }}
      />
      {!playing && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label="Play the walkthrough"
          className="fm-btn"
          style={{ position: "absolute", left: "50%", top: "50%", width: 104, height: 104, marginLeft: -52, marginTop: -52, borderRadius: 28, background: "var(--fm-acid)", border: "2.5px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <PlayIcon size={40} />
        </button>
      )}
      <button type="button" onClick={togglePlay} aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"} className="fm-btn" style={{ ...ctrl, left: 16, bottom: 20, background: "#FFFFFF", color: "#0B0B0F" }}>
        {playing ? (
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="#0B0B0F" /></svg>
        ) : (
          <PlayIcon size={14} />
        )}
        <span className="hidden sm:inline">{playing ? "PAUSE" : "PLAY"}</span>
      </button>
      <button type="button" onClick={toggleSound} aria-pressed={!muted} aria-label="Sound" className="fm-btn" style={{ ...ctrl, right: 16, bottom: 20, background: muted ? "#FFFFFF" : "var(--fm-acid)", color: "#0B0B0F" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0B0B0F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="#0B0B0F" />
          {muted ? <path d="M17 9l5 5M22 9l-5 5" /> : <path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" />}
        </svg>
        <span className="hidden sm:inline">{muted ? "SOUND OFF" : "SOUND ON"}</span>
      </button>
      <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 6, background: "var(--fm-track)" }}>
        <div style={{ width: `${progress * 100}%`, height: "100%", background: "var(--fm-cobalt)", transition: "width .25s linear" }} />
      </div>
    </div>
  );
};

const StepCard =({ top, bg, fg, step, title, body, children }) => (
  <article
    style={{ position: "sticky", top, minHeight: 380, boxSizing: "border-box", padding: "clamp(28px, 4vw, 52px)", background: bg, color: fg, border: "2.5px solid #0B0B0F", borderRadius: 28, boxShadow: "10px 10px 0 #0B0B0F", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 32, alignItems: "center" }}
  >
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <span className="fm-mono" style={{ fontSize: 15 }}>STEP {step}</span>
      <h3 className="fm-display" style={{ margin: 0, fontSize: "clamp(34px, 4vw, 54px)", letterSpacing: "-0.03em", lineHeight: 1 }}>{title}</h3>
      <p style={{ margin: 0, fontSize: 19, lineHeight: 1.5 }}>{body}</p>
    </div>
    <div aria-hidden="true" style={{ display: "flex", justifyContent: "center" }}>{children}</div>
  </article>
);

const Feature = ({ bg, fg = "#0B0B0F", icon, title, body }) => (
  <div
    className="fm-pop fm-lift"
    style={{ minHeight: 300, boxSizing: "border-box", padding: 32, background: bg, color: fg, border: "2.5px solid var(--fm-line)", borderRadius: 24, boxShadow: "7px 7px 0 var(--fm-line)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 20 }}
  >
    <span aria-hidden="true">{icon}</span>
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <h3 className="fm-display" style={{ margin: 0, fontSize: 32, letterSpacing: "-0.02em" }}>{title}</h3>
      <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>{body}</p>
    </div>
  </div>
);

export default Home;
