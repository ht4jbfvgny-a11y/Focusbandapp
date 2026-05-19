import { useState, useEffect, useRef } from "react";

/* ── GLOBAL CSS INJECTED ── */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    @keyframes heartbeat {
      0%,100% { transform: scale(1); }
      14%      { transform: scale(1.18); }
      28%      { transform: scale(1); }
      42%      { transform: scale(1.10); }
    }
    @keyframes sonar {
      0%   { transform: scale(1); opacity: 0.7; }
      100% { transform: scale(2.8); opacity: 0; }
    }
    @keyframes sosFlash {
      0%,100% { background: rgba(220,38,38,0.05); }
      50%     { background: rgba(220,38,38,0.20); }
    }
    @keyframes fadeSlideIn {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes barGrow {
      from { transform: scaleY(0); }
      to   { transform: scaleY(1); }
    }
    @keyframes glowPulse {
      0%,100% { box-shadow: 0 0 20px #0D948866; }
      50%      { box-shadow: 0 0 45px #0D9488cc; }
    }
    @keyframes timerGlow {
      0%,100% { filter: drop-shadow(0 0 8px #0D9488); }
      50%      { filter: drop-shadow(0 0 20px #0D9488); }
    }
    @keyframes shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }

    .btn-hover {
      transition: transform 0.18s ease, box-shadow 0.18s ease !important;
    }
    .btn-hover:hover {
      transform: scale(1.04) !important;
      box-shadow: 0 0 24px rgba(13,148,136,0.5) !important;
    }
    .btn-sos:hover {
      box-shadow: 0 0 40px rgba(220,38,38,0.7) !important;
    }
    .nav-icon {
      transition: transform 0.2s ease;
    }
    .nav-icon:hover { transform: scale(1.2); }
  `}</style>
);

/* ── COLORS ── */
const C = {
  teal:    "#0D9488",
  dark:    "#0D1B2A",
  navy:    "#132D46",
  success: "#22C55E",
  warning: "#F59E0B",
  danger:  "#EF4444",
  sos:     "#DC2626",
  gray:    "#94A3B8",
  white:   "#FFFFFF",
  card:    "#1E3A5F",
};

/* ── GLASS CARD ── */
const Glass = ({ children, style = {}, onClick }: { children: React.ReactNode; style?: React.CSSProperties; onClick?: () => void }) => (
  <div onClick={onClick} style={{
    background: "rgba(30,58,95,0.45)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
    borderRadius: 14,
    padding: "12px 16px",
    ...style
  }}>
    {children}
  </div>
);

/* ── SCREEN WRAPPER ── */
const Screen = ({ children, style = {}, animate = true }: { children: React.ReactNode; style?: React.CSSProperties; animate?: boolean }) => (
  <div style={{
    width: 390, minHeight: 844,
    background: C.dark,
    position: "relative", overflow: "hidden", flexShrink: 0,
    fontFamily: "'DM Sans', sans-serif", color: C.white,
    animation: animate ? "fadeSlideIn 0.25s ease-out" : "none",
    ...style
  }}>
    {children}
  </div>
);

/* ── LABEL ── */
const Lbl = ({ children, color = C.gray, style = {} }: { children: React.ReactNode; color?: string; style?: React.CSSProperties }) => (
  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2,
    textTransform: "uppercase", color, ...style }}>
    {children}
  </div>
);

/* ── PRIMARY BUTTON ── */
const Btn = ({ children, style = {}, onClick, className = "btn-hover" }: { children: React.ReactNode; style?: React.CSSProperties; onClick?: () => void; className?: string }) => (
  <button onClick={onClick} className={className} style={{
    border: "none", cursor: "pointer", fontFamily: "inherit",
    fontWeight: 700, fontSize: 15, color: C.white,
    background: `linear-gradient(135deg, ${C.teal}, #0f766e)`,
    borderRadius: 30, padding: "16px 0",
    width: 340, display: "block", margin: "0 auto",
    animation: "glowPulse 2.5s ease-in-out infinite",
    ...style
  }}>
    {children}
  </button>
);

/* ── NAVBAR ── */
const NAV = [
  { icon: "🏠", label: "Accueil",  s: 1 },
  { icon: "📊", label: "Stats",    s: 4 },
  { icon: "🎯", label: "Focus",    s: 2 },
  { icon: "🔔", label: "Alertes",  s: 3 },
  { icon: "⚙️", label: "Réglages", s: 5 },
];
const NavBar = ({ active, go }: { active: number; go: (i: number) => void }) => (
  <div style={{
    position: "absolute", bottom: 0, left: 0, right: 0, height: 84,
    background: "rgba(19,45,70,0.95)",
    backdropFilter: "blur(16px)",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    display: "flex", alignItems: "center", justifyContent: "space-around",
  }}>
    {NAV.map(n => (
      <button key={n.s} onClick={() => go(n.s)} className="nav-icon" style={{
        background: "none", border: "none", cursor: "pointer",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
      }}>
        <span style={{ fontSize: active === n.s ? 26 : 22, transition: "font-size 0.2s" }}>{n.icon}</span>
        <span style={{ fontSize: 10, fontWeight: 600,
          color: active === n.s ? C.teal : C.gray }}>{n.label}</span>
        {active === n.s && (
          <div style={{ width: 4, height: 4, borderRadius: "50%",
            background: C.teal, marginTop: -2 }} />
        )}
      </button>
    ))}
  </div>
);

/* ════════════════════════════════════════
   SCREEN 01 — ONBOARDING
════════════════════════════════════════ */
const Onboarding = ({ go }: { go: (i: number) => void }) => {
  const [pulse, setPulse] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setPulse(p => !p), 1400);
    return () => clearInterval(t);
  }, []);

  return (
    <Screen>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: `radial-gradient(ellipse 300px 300px at 50% 160px, ${C.teal}22, transparent)`,
      }} />

      <div style={{ position: "absolute", top: 80, left: "50%", transform: "translateX(-50%)" }}>
        {[0, 0.6, 1.2].map((delay, i) => (
          <div key={i} style={{
            position: "absolute", width: 80, height: 80,
            borderRadius: "50%", border: `2px solid ${C.teal}`,
            top: 0, left: 0,
            animation: `sonar 2.4s ease-out ${delay}s infinite`,
          }} />
        ))}
      </div>

      <div style={{
        width: 80, height: 80, borderRadius: "50%",
        background: `linear-gradient(135deg, ${C.teal}, #0f766e)`,
        margin: "120px auto 0", position: "relative", zIndex: 2,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 28, fontWeight: 800, fontFamily: "'Syne', sans-serif",
        boxShadow: `0 0 40px ${C.teal}88`,
        animation: "glowPulse 2s ease-in-out infinite",
      }}>FB</div>

      <div style={{ textAlign: "center", marginTop: 36, padding: "0 24px" }}>
        <div style={{ fontSize: 26, fontWeight: 800, fontFamily: "'Syne', sans-serif", lineHeight: 1.2 }}>
          Connecte ton FocusBand
        </div>
        <div style={{ fontSize: 14, color: C.gray, marginTop: 10 }}>
          Assure-toi que le Bluetooth est activé
        </div>
      </div>

      <Glass style={{
        width: 300, margin: "32px auto 0",
        border: `1px solid ${pulse ? C.teal : "rgba(255,255,255,0.06)"}`,
        transition: "border-color 0.6s",
      }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>FocusBand Pro · BLE 4.2</div>
        <div style={{ fontSize: 13, color: C.success, marginTop: 6 }}>● Disponible</div>
        <div style={{ height: 4, background: C.navy, borderRadius: 2, marginTop: 12, overflow: "hidden" }}>
          <div style={{
            height: "100%", background: `linear-gradient(90deg, ${C.teal}, #5eead4)`,
            borderRadius: 2, width: pulse ? "75%" : "25%", transition: "width 1.4s ease",
          }} />
        </div>
      </Glass>

      <div style={{ marginTop: 48 }}>
        <Btn onClick={() => go(1)}>Se connecter</Btn>
        <button onClick={() => go(1)} className="btn-hover" style={{
          display: "block", margin: "14px auto 0", background: "none",
          border: `1px solid ${C.teal}`, borderRadius: 30,
          width: 340, padding: "15px 0", color: C.teal,
          fontFamily: "inherit", fontWeight: 600, fontSize: 15, cursor: "pointer",
        }}>Passer</button>
      </div>
    </Screen>
  );
};

/* ════════════════════════════════════════
   SCREEN 02 — DASHBOARD
════════════════════════════════════════ */
const Dashboard = ({ go }: { go: (i: number) => void }) => {
  const [bpm, setBpm] = useState(72);
  useEffect(() => {
    const t1 = setInterval(() => setBpm(68 + Math.floor(Math.random() * 14)), 1800);
    return () => clearInterval(t1);
  }, []);

  const focus = 78;
  const circ = 2 * Math.PI * 92;

  return (
    <Screen>
      <div style={{
        position: "absolute", top: -40, left: "50%", transform: "translateX(-50%)",
        width: 300, height: 300, borderRadius: "50%",
        background: `radial-gradient(circle, ${C.teal}18, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{
        height: 50, background: "rgba(19,45,70,0.8)", padding: "0 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        backdropFilter: "blur(8px)",
      }}>
        <span style={{ fontWeight: 700, fontSize: 15, fontFamily: "'Syne', sans-serif" }}>9:41</span>
        <span style={{ fontSize: 13, color: C.gray }}>📶 🔋 78%</span>
      </div>

      <div style={{ padding: "16px 24px 0" }}>
        <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>Bonjour, Nour 👋</div>
        <div style={{ fontSize: 12, color: C.gray }}>Lun. 19 Mai</div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <div style={{ position: "relative", width: 200, height: 200 }}>
          <svg width="200" height="200" style={{
            position: "absolute",
            animation: "timerGlow 2.5s ease-in-out infinite",
          }}>
            <circle cx="100" cy="100" r="92" fill="none" stroke={C.navy} strokeWidth="8" />
            <circle cx="100" cy="100" r="92" fill="none" stroke={`${C.teal}33`} strokeWidth="8"
              strokeDasharray={`${circ}`} transform="rotate(-90 100 100)" />
            <circle cx="100" cy="100" r="92" fill="none"
              stroke="url(#tealGrad)" strokeWidth="8"
              strokeDasharray={`${(focus / 100) * circ} ${circ}`}
              strokeLinecap="round" transform="rotate(-90 100 100)" />
            <defs>
              <linearGradient id="tealGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#5eead4" />
                <stop offset="100%" stopColor={C.teal} />
              </linearGradient>
            </defs>
          </svg>
          <div style={{
            position: "absolute", inset: 10, borderRadius: "50%",
            background: `radial-gradient(circle, ${C.navy} 60%, ${C.dark})`,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ fontSize: 38, fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>{focus}</div>
            <div style={{ fontSize: 12, color: C.teal, fontWeight: 700 }}>% focus</div>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, padding: "14px 24px 0" }}>
        <Glass style={{ flex: 1 }}>
          <Lbl>BPM</Lbl>
          <div style={{
            fontSize: 30, fontWeight: 800, color: C.danger, marginTop: 4,
            fontFamily: "'Syne', sans-serif",
            animation: "heartbeat 0.85s ease infinite",
            display: "inline-block",
          }}>{bpm}</div>
          <div style={{ fontSize: 12, color: C.gray }}>bpm</div>
        </Glass>
        <Glass style={{ flex: 1 }}>
          <Lbl>Activité</Lbl>
          <div style={{
            fontSize: 30, fontWeight: 800, color: C.warning, marginTop: 4,
            fontFamily: "'Syne', sans-serif",
          }}>62</div>
          <div style={{ fontSize: 12, color: C.gray }}>%</div>
        </Glass>
      </div>

      <div style={{
        margin: "12px 24px 0",
        background: `${C.warning}22`,
        border: `1px solid ${C.warning}66`,
        borderRadius: 12, padding: "11px 16px",
        fontSize: 13, color: C.warning, fontWeight: 600,
        backdropFilter: "blur(8px)",
      }}>
        ⚡ Pause détectée depuis 22 min
      </div>

      <div style={{ marginTop: 14 }}>
        <Btn onClick={() => go(2)}>Démarrer une session focus</Btn>
        <button onClick={() => go(3)} className="btn-hover btn-sos" style={{
          display: "block", margin: "10px auto 0",
          background: `${C.sos}22`, border: `1px solid ${C.sos}`,
          borderRadius: 30, width: 340, padding: "14px 0",
          color: C.sos, fontFamily: "inherit", fontWeight: 700, fontSize: 14, cursor: "pointer",
        }}>🚨 Urgence — Appeler les secours</button>
      </div>

      <NavBar active={1} go={go} />
    </Screen>
  );
};

/* ════════════════════════════════════════
   SCREEN 03 — FOCUS MODE
════════════════════════════════════════ */
const FocusMode = ({ go }: { go: (i: number) => void }) => {
  const [secs, setSecs] = useState(25 * 60);
  const [running, setRunning] = useState(true);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (running) ref.current = setInterval(() => setSecs(s => s > 0 ? s - 1 : 0), 1000);
    else if (ref.current) clearInterval(ref.current);
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [running]);

  const mm = String(Math.floor(secs / 60)).padStart(2, "0");
  const ss2 = String(secs % 60).padStart(2, "0");
  const pct = 1 - secs / (25 * 60);
  const circ = 2 * Math.PI * 112;
  const nearEnd = secs < 300;

  return (
    <Screen>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: nearEnd
          ? `radial-gradient(ellipse 260px 260px at 50% 320px, ${C.danger}18, transparent)`
          : `radial-gradient(ellipse 260px 260px at 50% 320px, ${C.teal}14, transparent)`,
        transition: "background 1s",
      }} />

      <div style={{ padding: "56px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Mode Focus</div>
        <button onClick={() => go(1)} style={{
          width: 40, height: 40, borderRadius: "50%",
          background: "rgba(30,58,95,0.6)", border: "none",
          color: C.white, fontSize: 18, cursor: "pointer",
          backdropFilter: "blur(8px)",
        }}>✕</button>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 28 }}>
        <div style={{ position: "relative", width: 240, height: 240 }}>
          <svg width="240" height="240" style={{
            position: "absolute",
            animation: "timerGlow 2.5s ease-in-out infinite",
            filter: nearEnd
              ? `drop-shadow(0 0 14px ${C.danger})`
              : `drop-shadow(0 0 12px ${C.teal})`,
            transition: "filter 1s",
          }}>
            <circle cx="120" cy="120" r="112" fill="none" stroke={C.navy} strokeWidth="7" />
            <circle cx="120" cy="120" r="112" fill="none"
              stroke={nearEnd ? C.danger : C.teal} strokeWidth="7"
              strokeDasharray={`${pct * circ} ${circ}`}
              strokeLinecap="round" transform="rotate(-90 120 120)"
              style={{ transition: "stroke 1s" }} />
          </svg>
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              fontSize: 52, fontWeight: 800, fontFamily: "'Syne', sans-serif",
              letterSpacing: -2,
              color: nearEnd ? C.danger : C.white,
              transition: "color 1s",
            }}>{mm}:{ss2}</div>
            <div style={{ fontSize: 12, color: C.gray, marginTop: 4 }}>Temps de focus restant</div>
          </div>
        </div>
      </div>

      <Glass style={{ margin: "20px 24px 0" }}>
        <div style={{ fontSize: 14 }}>🎯 Objectif : Finir le rapport Figma</div>
      </Glass>

      <div style={{ padding: "18px 24px 0" }}>
        <Lbl style={{ marginBottom: 12 }}>Apps bloquées</Lbl>
        <div style={{ display: "flex", gap: 12 }}>
          {[["📸","Instagram"], ["🎵","TikTok"], ["▶️","YouTube"]].map(([ic, name], i) => (
            <div key={i} style={{ position: "relative", textAlign: "center" }}>
              <Glass style={{
                width: 52, height: 52, display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: 22, padding: 0, borderRadius: 12,
              }}>{ic}</Glass>
              <div style={{
                position: "absolute", top: -4, right: -4,
                background: C.sos, borderRadius: "50%",
                width: 18, height: 18, display: "flex",
                alignItems: "center", justifyContent: "center", fontSize: 9,
              }}>🚫</div>
              <div style={{ fontSize: 9, color: C.gray, marginTop: 4 }}>{name}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, padding: "16px 24px 0" }}>
        {[["Focus","78%",C.teal],["BPM","72",C.danger],["GSR","0.4",C.warning]].map(([l,v,c]) => (
          <Glass key={l} style={{ flex: 1, textAlign: "center" }}>
            <Lbl style={{ marginBottom: 4 }}>{l}</Lbl>
            <div style={{ fontSize: 20, fontWeight: 800, color: c as string, fontFamily: "'Syne', sans-serif" }}>{v}</div>
          </Glass>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, padding: "20px 24px 0" }}>
        <button onClick={() => setRunning(r => !r)} className="btn-hover" style={{
          flex: 1, padding: "14px 0", borderRadius: 30,
          background: "none", border: `1px solid ${C.gray}`,
          color: C.white, fontFamily: "inherit", fontWeight: 700, fontSize: 14, cursor: "pointer",
        }}>{running ? "⏸ Pause" : "▶ Reprendre"}</button>
        <button onClick={() => go(1)} className="btn-hover" style={{
          flex: 1, padding: "14px 0", borderRadius: 30,
          background: `linear-gradient(135deg, ${C.danger}, #b91c1c)`,
          border: "none", color: C.white,
          fontFamily: "inherit", fontWeight: 700, fontSize: 14, cursor: "pointer",
        }}>Terminer</button>
      </div>

      <NavBar active={2} go={go} />
    </Screen>
  );
};

/* ════════════════════════════════════════
   SCREEN 04 — ALERT SOS
════════════════════════════════════════ */
const AlertSOS = ({ go }: { go: (i: number) => void }) => {
  const [countdown, setCountdown] = useState(30);
  useEffect(() => {
    const t = setInterval(() => setCountdown(c => c > 0 ? c - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <Screen style={{ animation: "sosFlash 1s ease-in-out infinite, fadeSlideIn 0.25s ease-out" }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: `radial-gradient(ellipse 300px 300px at 50% 200px, ${C.sos}28, transparent)`,
      }} />

      <div style={{ display: "flex", justifyContent: "center", marginTop: 90, position: "relative" }}>
        {[0, 0.5].map((d, i) => (
          <div key={i} style={{
            position: "absolute", width: 100, height: 100,
            borderRadius: "50%", border: `2px solid ${C.sos}`,
            top: 0, left: "50%", transform: "translateX(-50%)",
            animation: `sonar 1.8s ease-out ${d}s infinite`,
          }} />
        ))}
        <div style={{
          width: 100, height: 100, borderRadius: "50%",
          background: `${C.sos}30`, border: `2px solid ${C.sos}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 44, position: "relative", zIndex: 2,
          boxShadow: `0 0 40px ${C.sos}66`,
        }}>🚨</div>
      </div>

      <div style={{ textAlign: "center", marginTop: 22 }}>
        <Lbl color={C.sos} style={{ marginBottom: 8, fontSize: 13 }}>Alerte détectée</Lbl>
        <div style={{ fontSize: 14, color: C.gray, padding: "0 36px", lineHeight: 1.5 }}>
          Inactivité prolongée — comportement anormal détecté
        </div>
      </div>

      <div style={{ padding: "22px 24px 0" }}>
        <button className="btn-hover btn-sos" style={{
          width: "100%", padding: "20px 0", borderRadius: 36,
          background: `linear-gradient(135deg, ${C.sos}, #b91c1c)`,
          border: "none", color: C.white, fontFamily: "'Syne', sans-serif",
          fontWeight: 800, fontSize: 20, cursor: "pointer",
          boxShadow: `0 0 40px ${C.sos}99`,
          animation: "glowPulse 1.2s ease-in-out infinite",
        }}>🚨 Appeler Police — 17</button>

        <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
          {[["SAMU 15", C.warning], ["Pompiers 18", C.warning]].map(([l, c]) => (
            <button key={l} className="btn-hover" style={{
              flex: 1, padding: "14px 0", borderRadius: 12,
              background: `${c}18`, border: `1px solid ${c}`,
              color: c as string, fontFamily: "inherit", fontWeight: 700,
              fontSize: 14, cursor: "pointer",
            }}>{l}</button>
          ))}
        </div>

        <Glass style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 12, color: C.gray }}>Contacter proche d'urgence</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>Maman · 06 XX XX XX XX</div>
          </div>
          <div style={{
            width: 42, height: 42, borderRadius: "50%",
            background: `linear-gradient(135deg, ${C.success}, #16a34a)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
            boxShadow: `0 0 16px ${C.success}66`,
          }}>📞</div>
        </Glass>

        <button onClick={() => go(1)} style={{
          display: "block", margin: "16px auto 0",
          background: "none", border: "none",
          color: C.gray, fontFamily: "inherit", fontSize: 13, cursor: "pointer",
          textDecoration: "underline",
        }}>Fausse alerte — annuler</button>

        <div style={{ textAlign: "center", marginTop: 8, fontSize: 13, color: C.sos, fontWeight: 600 }}>
          Appel automatique dans {countdown}s
        </div>
        <div style={{ height: 6, background: C.card, borderRadius: 3, margin: "8px auto 0", width: 300, overflow: "hidden" }}>
          <div style={{
            height: "100%",
            background: `linear-gradient(90deg, ${C.sos}, #f87171)`,
            borderRadius: 3, width: `${(countdown / 30) * 100}%`,
            transition: "width 1s linear",
          }} />
        </div>
      </div>

      <NavBar active={3} go={go} />
    </Screen>
  );
};

/* ════════════════════════════════════════
   SCREEN 05 — STATISTICS
════════════════════════════════════════ */
const Statistics = ({ go }: { go: (i: number) => void }) => {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { setTimeout(() => setAnimated(true), 100); }, []);

  const days = ["L","M","M","J","V","S","D"];
  const heights = [60, 90, 75, 110, 85, 40, 70];
  const sessions = [
    { name: "Session matin",    time: "08:30", score: 92, color: C.success },
    { name: "Après-midi focus", time: "14:00", score: 65, color: C.warning },
    { name: "Soirée",           time: "19:30", score: 45, color: C.danger },
  ];
  const goals = [
    { label: "Sessions / semaine", pct: 71, color: C.teal },
    { label: "Objectif focus",     pct: 84, color: C.success },
    { label: "Activité physique",  pct: 55, color: C.warning },
  ];

  return (
    <Screen>
      <div style={{ padding: "56px 24px 0" }}>
        <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Mes statistiques</div>
        <div style={{ fontSize: 12, color: C.gray, marginTop: 4 }}>Cette semaine</div>
      </div>

      <Glass style={{ margin: "16px 24px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <Lbl style={{ marginBottom: 4 }}>Score moyen</Lbl>
          <div style={{ fontSize: 13, color: C.gray }}>Score de focus moyen</div>
        </div>
        <div style={{
          fontSize: 38, fontWeight: 800, color: C.teal,
          fontFamily: "'Syne', sans-serif",
          textShadow: `0 0 20px ${C.teal}88`,
        }}>78%</div>
      </Glass>

      <div style={{ padding: "18px 24px 0" }}>
        <Lbl style={{ marginBottom: 14 }}>Activité — 7 derniers jours</Lbl>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
          {heights.map((h, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{
                width: "100%",
                height: animated ? h : 0,
                background: h === 110
                  ? `linear-gradient(180deg, #5eead4, ${C.teal})`
                  : `linear-gradient(180deg, ${C.card}, ${C.navy})`,
                borderRadius: "4px 4px 0 0",
                transition: `height 0.7s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.08}s`,
                boxShadow: h === 110 ? `0 0 12px ${C.teal}88` : "none",
              }} />
              <div style={{ fontSize: 11, color: C.gray }}>{days[i]}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 24px 0" }}>
        <Lbl style={{ marginBottom: 10 }}>Sessions récentes</Lbl>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {sessions.map((s, i) => (
            <Glass key={s.name} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              animation: `fadeSlideIn 0.4s ease-out ${i * 0.1}s both`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: "50%", background: s.color,
                  boxShadow: `0 0 8px ${s.color}`,
                }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: C.gray }}>{s.time}</div>
                </div>
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: s.color, fontFamily: "'Syne', sans-serif" }}>
                {s.score}%
              </div>
            </Glass>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 24px 100px" }}>
        <Lbl style={{ marginBottom: 12 }}>Objectifs semaine</Lbl>
        {goals.map(g => (
          <div key={g.label} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: C.gray }}>{g.label}</span>
              <span style={{ color: g.color, fontWeight: 700 }}>{g.pct}%</span>
            </div>
            <div style={{ height: 8, background: C.card, borderRadius: 4, overflow: "hidden" }}>
              <div style={{
                height: "100%", background: g.color, borderRadius: 4,
                width: animated ? `${g.pct}%` : "0%",
                transition: "width 0.9s cubic-bezier(0.34,1.56,0.64,1) 0.3s",
                boxShadow: `0 0 8px ${g.color}88`,
              }} />
            </div>
          </div>
        ))}
      </div>

      <NavBar active={4} go={go} />
    </Screen>
  );
};

/* ════════════════════════════════════════
   SCREEN 06 — SETTINGS
════════════════════════════════════════ */
const Settings = ({ go }: { go: (i: number) => void }) => {
  const [toggles, setToggles] = useState([true, true, true]);
  const toggle = (i: number) => setToggles(t => t.map((v, j) => j === i ? !v : v));
  const labels = ["Rappels vibration", "Notifications push", "Mode SOS automatique"];

  return (
    <Screen>
      <div style={{ padding: "56px 24px 0" }}>
        <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'Syne', sans-serif" }}>Paramètres</div>
      </div>

      <div style={{ padding: "18px 24px 0" }}>
        <Lbl style={{ marginBottom: 8 }}>Appareil</Lbl>
        <Glass style={{ padding: 0, overflow: "hidden" }}>
          {[
            { l: "FocusBand Pro", r: <span style={{ color: C.success, fontSize: 13, fontWeight: 600 }}>Connecté ✓</span> },
            { l: "Batterie", r: (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 80, height: 8, background: C.navy, borderRadius: 4, overflow: "hidden" }}>
                  <div style={{ width: "78%", height: "100%",
                    background: `linear-gradient(90deg, ${C.teal}, #5eead4)`,
                    boxShadow: `0 0 8px ${C.teal}88`,
                  }} />
                </div>
                <span style={{ color: C.teal, fontSize: 13, fontWeight: 700 }}>78%</span>
              </div>
            )},
            { l: "Firmware", r: <span style={{ color: C.gray, fontSize: 13 }}>v2.1.0</span> },
          ].map(({ l, r }, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 16px",
              borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}>
              <span style={{ fontSize: 14 }}>{l}</span>
              {r}
            </div>
          ))}
        </Glass>
      </div>

      <div style={{ padding: "14px 24px 0" }}>
        <Lbl style={{ marginBottom: 8 }}>Alertes</Lbl>
        <Glass style={{ padding: 0, overflow: "hidden" }}>
          {labels.map((l, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 16px",
              borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}>
              <span style={{ fontSize: 14 }}>{l}</span>
              <div onClick={() => toggle(i)} style={{
                width: 46, height: 26, borderRadius: 13, cursor: "pointer",
                background: toggles[i] ? (i === 2 ? C.sos : C.teal) : C.navy,
                position: "relative", transition: "background 0.25s",
                boxShadow: toggles[i] ? `0 0 12px ${i === 2 ? C.sos : C.teal}88` : "none",
              }}>
                <div style={{
                  position: "absolute", top: 3,
                  width: 20, height: 20, borderRadius: "50%", background: C.white,
                  left: toggles[i] ? 23 : 3, transition: "left 0.25s",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.3)",
                }} />
              </div>
            </div>
          ))}
        </Glass>
      </div>

      <div style={{ padding: "14px 24px 0" }}>
        <Lbl style={{ marginBottom: 10 }}>Seuil procrastination</Lbl>
        <div style={{ position: "relative", height: 8, background: C.card, borderRadius: 4 }}>
          <div style={{
            width: "60%", height: "100%",
            background: `linear-gradient(90deg, ${C.teal}, #5eead4)`,
            borderRadius: 4,
            boxShadow: `0 0 10px ${C.teal}88`,
          }} />
          <div style={{
            position: "absolute", top: -6, left: "60%",
            transform: "translateX(-50%)",
            width: 20, height: 20, borderRadius: "50%",
            background: C.teal,
            boxShadow: `0 0 12px ${C.teal}`,
          }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 12, color: C.gray }}>
          <span>5 min</span>
          <span style={{ color: C.teal, fontWeight: 700 }}>20 min</span>
          <span>60 min</span>
        </div>
      </div>

      <div style={{ padding: "14px 24px 100px" }}>
        <button className="btn-hover btn-sos" style={{
          width: "100%", padding: "14px 0", borderRadius: 12,
          background: `${C.sos}18`, border: `1px solid ${C.sos}`,
          color: C.sos, fontFamily: "inherit", fontWeight: 700,
          fontSize: 14, cursor: "pointer",
        }}>Modifier le contact d'urgence</button>
      </div>

      <NavBar active={5} go={go} />
    </Screen>
  );
};

/* ════════════════════════════════════════
   APP SHELL
════════════════════════════════════════ */
const SCREENS = [Onboarding, Dashboard, FocusMode, AlertSOS, Statistics, Settings];
const NAMES   = ["Onboarding","Dashboard","Focus","Urgence","Stats","Réglages"];

export default function App() {
  const [current, setCurrent] = useState(0);
  const go = (i: number) => setCurrent(i);
  const Comp = SCREENS[current];

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse 800px 600px at 50% 0%, #0a2540, #020c18)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
    }}>
      <GlobalStyles />

      <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 38, height: 38, borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.teal}, #0f766e)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 800, color: C.white,
          fontFamily: "'Syne', sans-serif",
          boxShadow: `0 0 20px ${C.teal}66`,
        }}>FB</div>
        <span style={{ color: C.white, fontSize: 18, fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>
          FocusBand
        </span>
        <span style={{
          fontSize: 11, background: `${C.teal}22`, color: C.teal,
          border: `1px solid ${C.teal}44`, borderRadius: 20, padding: "2px 10px", fontWeight: 600,
        }}>v2.0</span>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap", justifyContent: "center", maxWidth: 480 }}>
        {NAMES.map((n, i) => (
          <button key={i} onClick={() => go(i)} className="btn-hover" style={{
            padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600,
            cursor: "pointer", border: "none", fontFamily: "inherit",
            background: current === i ? C.teal : "rgba(30,58,95,0.6)",
            color: current === i ? C.white : C.gray,
            backdropFilter: "blur(8px)",
            transition: "all 0.2s",
            boxShadow: current === i ? `0 0 16px ${C.teal}66` : "none",
          }}>{n}</button>
        ))}
      </div>

      <div style={{
        border: "3px solid rgba(13,148,136,0.3)",
        borderRadius: 46, overflow: "hidden",
        boxShadow: `0 0 80px ${C.teal}22, 0 40px 80px rgba(0,0,0,0.6)`,
        position: "relative",
      }}>
        <Comp key={current} go={go} />
      </div>

      <div style={{ color: C.gray, fontSize: 12, marginTop: 16, opacity: 0.7 }}>
        Clique les boutons pour naviguer • FocusBand v2.0
      </div>
    </div>
  );
}
