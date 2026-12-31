"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// A working model of rule 100102 from the SOC lab: eight failed Windows logins
// (rule 60122) for one account within 120 seconds raise a single level 10
// alert. The numbers match the published rule and the test on 29 December 2026:
// ten logins, ten level 5 alerts, and one more once the rule existed.
// It plays by itself when reached, first without the rule and then with it.
const LOGINS = 10;
const THRESHOLD = 8;
const EVERY = 430; // ms between logins
const TRAVEL = 950; // ms through the tunnel
const RUN = (LOGINS - 1) * EVERY + TRAVEL;
const HOLD = 2400; // pause on the first result before the rule switches on
const TICK = 60;

export default function DetectionDemo() {
  const stage = useRef<HTMLDivElement>(null);
  // Before scripting, and for readers who prefer less motion, the finished
  // picture: the rule on and every login delivered.
  const [rule, setRule] = useState(true);
  const [clock, setClock] = useState(RUN);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  // The first showing moves on to the rule by itself, until someone takes over.
  const [guided, setGuided] = useState(false);
  const [touched, setTouched] = useState(false);

  const sent = clock <= 0 ? 0 : Math.min(LOGINS, Math.floor((clock - 1) / EVERY) + 1);
  const landed = Math.max(0, Math.min(LOGINS, Math.floor((clock - TRAVEL) / EVERY) + 1));
  const fired = rule && landed >= THRESHOLD;
  const done = clock >= RUN;
  const active = playing && onScreen;

  const start = (withRule: boolean) => {
    setRule(withRule);
    setRun((r) => r + 1);
    const still = !document.documentElement.classList.contains("motion");
    setClock(still ? RUN : 0);
    setPlaying(!still);
  };

  // Clear the stage as it comes into view; begin once most of it is visible.
  useEffect(() => {
    const el = stage.current;
    if (!el || !document.documentElement.classList.contains("motion")) return;
    let begun = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!begun && e.isIntersecting) {
          begun = true;
          setGuided(true);
          setRule(false);
          setClock(0);
          setPlaying(true);
        }
        setOnScreen(e.intersectionRatio >= 0.35);
      },
      { threshold: [0, 0.35] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      // A throttled tab shouldn't jump ahead when it wakes.
      const step = Math.min(now - last, 200);
      last = now;
      setClock((c) => c + step);
    }, TICK);
    return () => clearInterval(id);
  }, [active, run]);

  // End of a run: carry on to the rule during the first showing, else stop.
  const next = done && playing && (guided && !rule ? (clock >= RUN + HOLD ? "rule" : null) : "stop");
  useEffect(() => {
    if (next === "stop") {
      const id = setTimeout(() => {
        setPlaying(false);
        setGuided(false);
      });
      return () => clearTimeout(id);
    }
    if (next === "rule") {
      const id = setTimeout(() => start(true));
      return () => clearTimeout(id);
    }
  }, [next]);

  const verdict = fired
    ? { title: "Level 10 alert", body: "Repeated failed logins, same account. One thing to open." }
    : done
      ? { title: "Ten level 5 alerts", body: "Every login recorded. Nothing says they belong together." }
      : null;

  return (
    <div ref={stage} className="demo tone-ink" data-paused={active ? undefined : ""}>
      <div className="demo-bar">
        <button
          type="button"
          role="switch"
          aria-checked={rule}
          className="demo-switch"
          data-nudge={guided && !rule && done ? "" : undefined}
          onClick={() => {
            setTouched(true);
            setGuided(false);
            start(!rule);
          }}
        >
          <span aria-hidden className="demo-track">
            <span />
          </span>
          <span>
            My rule, <span className="font-mono">100102</span>
          </span>
          <span aria-hidden className="label text-accent">
            {rule ? "On" : "Off"}
          </span>
        </button>
        <p className="demo-logic label text-muted">8 failed logins / same account / 120 s</p>
        <button
          type="button"
          className="demo-play label"
          onClick={() => {
            setTouched(true);
            if (playing) setPlaying(false);
            else if (done) {
              setGuided(false);
              start(rule);
            } else setPlaying(true);
          }}
        >
          {playing ? "Pause" : done ? "Replay" : "Play"}
        </button>
      </div>

      <p className="sr-only">
        A model of the test in this lab. Ten failed Windows logins leave my laptop, travel through the WireGuard tunnel and
        arrive in Wazuh as ten separate level 5 alerts. With my rule 100102 switched on, the eighth login raises one level
        10 alert that joins them together.
      </p>

      <div aria-hidden className="demo-scene">
        <div className="demo-laptop">
          <p className="label text-accent">Windows laptop</p>
          <div className="demo-screen">
            <p className="font-semibold">Sign in</p>
            <p key={`a${run}-${sent}`} className={`demo-field ${sent ? "demo-shake" : ""}`}>
              soclab-fake
            </p>
            <p className="demo-field">••••••••</p>
            <p className="demo-fail">{sent ? `Failed attempt ${sent}` : " "}</p>
          </div>
        </div>

        <div className="demo-tunnel">
          <p className="label text-accent">WireGuard</p>
          <div className="demo-pipe">
            {Array.from({ length: sent }, (_, i) => i)
              .filter((i) => i >= landed)
              .map((i) => (
                <span key={`${run}-${i}`} className="demo-packet" style={{ "--travel": `${TRAVEL}ms` } as CSSProperties}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 10V7a5 5 0 0 1 10 0v3h1.5v11h-13V10H7Zm2.2 0h5.6V7a2.8 2.8 0 0 0-5.6 0v3Z" />
                  </svg>
                </span>
              ))}
          </div>
          <p className="text-sm text-muted">Encrypted on the way</p>
        </div>

        <div className="demo-server" data-fired={fired ? "" : undefined}>
          <p className="label flex justify-between gap-4 text-accent">
            <span>Wazuh, cloud server</span>
            <span className="tabular-nums">
              {landed} / {LOGINS}
            </span>
          </p>
          <ol className="demo-log">
            {Array.from({ length: LOGINS }, (_, i) => (
              <li
                key={i}
                data-landed={i < landed ? "" : undefined}
                data-joined={fired && i < THRESHOLD ? "" : undefined}
                style={{ "--i": i } as CSSProperties}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>Failed login</span>
                <span>60122</span>
                <span>Level 5</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Announced only after someone uses the controls, never while it plays itself. */}
      <div role={touched ? "status" : undefined} className="demo-verdict" data-fired={fired ? "" : undefined}>
        {verdict && (
          <p key={verdict.title} className="demo-verdict-in">
            <span className="display block text-2xl sm:text-3xl">{verdict.title}</span>
            <span className="mt-1.5 block leading-snug">{verdict.body}</span>
          </p>
        )}
      </div>
    </div>
  );
}
