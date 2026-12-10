"use client";

import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Send,
  MapPin,
  MessageSquare,
  Code2,
  BriefcaseBusiness,
  Globe,
  Copy,
  Check,
} from "lucide-react";

const EMAIL = "lintang.3312411113@students.polibatam.ac.id";

const socialLinks = [
  {
    name: "LinkedIn",
    handle: "Connect professionally",
    href: "https://www.linkedin.com/in/lintang-maharani-267036327/",
    icon: "linkedin",
    brand: "#0a66c2",
    bg: "linear-gradient(145deg, #3b94e8, #0a66c2)",
    edge: "#084c92",
    soft: "rgba(10,102,194,0.07)",
    rim: "rgba(10,102,194,0.28)",
    glow: "rgba(10,102,194,0.45)",
  },
  {
    name: "GitHub",
    handle: "Explore my repositories",
    href: "https://github.com/kafkalintang",
    icon: "github",
    brand: "#24292f",
    bg: "linear-gradient(145deg, #4b5563, #161b22)",
    edge: "#010409",
    soft: "rgba(36,41,47,0.06)",
    rim: "rgba(36,41,47,0.28)",
    glow: "rgba(36,41,47,0.45)",
  },
  {
    name: "Instagram",
    handle: "Follow my journey",
    href: "https://www.instagram.com/rhniirgr8/",
    icon: "instagram",
    brand: "#dc2743",
    bg: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
    edge: "#a3144a",
    soft: "rgba(220,39,67,0.06)",
    rim: "rgba(220,39,67,0.28)",
    glow: "rgba(220,39,67,0.45)",
  },
  {
    name: "X",
    handle: "Thoughts & updates",
    href: "https://x.com/raniinyourheart",
    icon: "x",
    brand: "#0f1419",
    bg: "linear-gradient(145deg, #3a3f45, #000000)",
    edge: "#000000",
    soft: "rgba(15,20,25,0.06)",
    rim: "rgba(15,20,25,0.28)",
    glow: "rgba(15,20,25,0.45)",
  },
  {
    name: "TikTok",
    handle: "Creative moments",
    href: "https://www.tiktok.com/@panggil.ajaranii",
    icon: "tiktok",
    brand: "#fe2c55",
    bg: "linear-gradient(145deg, #2e2e2e, #000000)",
    edge: "#000000",
    soft: "rgba(254,44,85,0.06)",
    rim: "rgba(254,44,85,0.3)",
    glow: "rgba(254,44,85,0.4)",
    iconFx:
      "drop-shadow(1.5px 1.5px 0 #fe2c55) drop-shadow(-1.5px -1.5px 0 #25f4ee)",
  },
  {
    name: "Discord",
    handle: "Let's connect",
    href: "https://discord.com/users/1548602363995099268/",
    icon: "discord",
    brand: "#5865f2",
    bg: "linear-gradient(145deg, #7b86f6, #5865f2)",
    edge: "#3c45a5",
    soft: "rgba(88,101,242,0.07)",
    rim: "rgba(88,101,242,0.3)",
    glow: "rgba(88,101,242,0.45)",
  },
];

function SocialIcon({ name }: { name: string }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  };

  switch (name) {
    case "linkedin":
      return (
        <svg {...common}>
          <path
            d="M20.45 2H3.55C2.7 2 2 2.68 2 3.53v16.94C2 21.32 2.7 22 3.55 22h16.9c.85 0 1.55-.68 1.55-1.53V3.53C22 2.68 21.3 2 20.45 2ZM8.08 18.5H5.1V9.4h2.98v9.1ZM6.59 8.15a1.73 1.73 0 1 1 0-3.46 1.73 1.73 0 0 1 0 3.46ZM18.9 18.5h-2.97v-4.43c0-1.06-.02-2.42-1.48-2.42-1.48 0-1.7 1.15-1.7 2.34v4.51H9.78V9.4h2.85v1.24h.04c.4-.72 1.36-1.48 2.8-1.48 3 0 3.53 1.97 3.53 4.53v4.81Z"
            fill="currentColor"
          />
        </svg>
      );

    case "github":
      return (
        <svg {...common} viewBox="0 0 24 24">
          <path
            d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.75-1.31-3.75-1.31-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.48-.28-5.09-1.25-5.09-5.54 0-1.23.44-2.23 1.16-3.01-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.73 10.73 0 0 1 5.63 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.78 1.16 1.78 1.16 3.01 0 4.3-2.61 5.26-5.1 5.54.4.34.76 1.02.76 2.06v3.07c0 .3.2.64.77.53A11.2 11.2 0 0 0 12 .8Z"
            fill="currentColor"
          />
        </svg>
      );

    case "instagram":
      return (
        <svg {...common}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
        </svg>
      );

    case "x":
      return (
        <svg {...common}>
          <path
            d="M18.9 2H22l-6.8 7.77L23 22h-6.1l-4.78-6.25L6.66 22H3.5l7.25-8.29L2.9 2h6.25l4.32 5.7L18.9 2Zm-1.08 18h1.72L8.05 3.9H6.2L17.82 20Z"
            fill="currentColor"
          />
        </svg>
      );

    case "tiktok":
      return (
        <svg {...common}>
          <path
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-3.98V2h-3.4v14.67a2.9 2.9 0 1 1-2.9-2.9c.31 0 .62.05.91.14v-3.48a6.34 6.34 0 1 0 5.39 6.26V9.32a8.18 8.18 0 0 0 4.78 1.53V7.46c-.35 0-.7-.03-1.01-.08Z"
            fill="currentColor"
          />
        </svg>
      );

    case "discord":
      return (
        <svg {...common}>
          <path
            d="M20.32 4.37a19.8 19.8 0 0 0-4.92-1.51.07.07 0 0 0-.08.04c-.21.37-.45.86-.62 1.24a18.27 18.27 0 0 0-5.4 0c-.18-.39-.42-.87-.63-1.24a.08.08 0 0 0-.08-.04 19.73 19.73 0 0 0-4.92 1.51.08.08 0 0 0-.04.03C.5 8.77-.36 13.03.08 17.23c0 .02.02.04.04.06a19.88 19.88 0 0 0 6.05 3.05.08.08 0 0 0 .09-.03c.47-.65.88-1.34 1.23-2.07a.08.08 0 0 0-.04-.11 13.12 13.12 0 0 1-1.89-.9.08.08 0 0 1 0-.14c.13-.1.26-.2.39-.3a.08.08 0 0 1 .08-.01 14.26 14.26 0 0 0 12.92 0 .08.08 0 0 1 .08.01c.13.1.26.2.39.3a.08.08 0 0 1 0 .14c-.6.35-1.23.65-1.89.9a.08.08 0 0 0-.04.11c.35.73.76 1.42 1.23 2.07a.08.08 0 0 0 .09.03 19.88 19.88 0 0 0 6.05-3.05.08.08 0 0 0 .04-.06c.53-4.85-.82-9.07-3.57-12.83a.08.08 0 0 0-.04-.03ZM8.02 14.72c-1.15 0-2.1-1.05-2.1-2.34 0-1.29.93-2.34 2.1-2.34 1.18 0 2.12 1.06 2.1 2.34 0 1.29-.93 2.34-2.1 2.34Zm7.96 0c-1.15 0-2.1-1.05-2.1-2.34 0-1.29.93-2.34 2.1-2.34 1.18 0 2.12 1.06 2.1 2.34 0 1.29-.93 2.34-2.1 2.34Z"
            fill="currentColor"
          />
        </svg>
      );

    default:
      return <Globe size={24} />;
  }
}

/* ------------------------------------------------------------------ */
/* 3D STYLES                                                           */
/* ------------------------------------------------------------------ */
const css = `
/* ---------- Entrance ---------- */
@keyframes c3d-rise {
  from { opacity: 0; transform: perspective(900px) translateY(42px) rotateX(14deg); }
  to   { opacity: 1; transform: perspective(900px) translateY(0) rotateX(0deg); }
}
.c3d-reveal {
  animation: c3d-rise .9s cubic-bezier(.2,.8,.2,1) both;
  animation-delay: var(--d, 0s);
}

/* ---------- Extruded heading ---------- */
.c3d-title {
  text-shadow:
    0 1px 0 #cbd5e1,
    0 2px 0 #cbd5e1,
    0 3px 0 #cbd5e1,
    0 4px 0 #cbd5e1,
    0 5px 0 #cbd5e1,
    0 6px 0 #cbd5e1,
    0 7px 0 #cbd5e1,
    0 8px 0 #cbd5e1,
    0 20px 24px rgba(15,23,42,.22);
}

/* ---------- Perspective floor grid ---------- */
.c3d-floor {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 380px;
  perspective: 420px;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(to top, #000 15%, transparent 95%);
          mask-image: linear-gradient(to top, #000 15%, transparent 95%);
}
.c3d-floor-grid {
  position: absolute;
  left: -50%; right: -50%;
  top: 0; bottom: -100%;
  transform: rotateX(62deg);
  transform-origin: 50% 0;
  background-image:
    linear-gradient(to right, rgba(148,163,184,.35) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(148,163,184,.35) 1px, transparent 1px);
  background-size: 56px 56px;
}

/* ---------- Rotating cube ---------- */
.c3d-scene {
  width: 140px; height: 140px;
  perspective: 800px;
  animation: c3d-float 6s ease-in-out infinite;
}
@keyframes c3d-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-16px); }
}
.c3d-cube {
  position: relative;
  width: 100%; height: 100%;
  transform-style: preserve-3d;
  animation: c3d-spin 20s linear infinite;
}
@keyframes c3d-spin {
  from { transform: rotateX(-22deg) rotateY(0deg); }
  to   { transform: rotateX(-22deg) rotateY(360deg); }
}
.c3d-face {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,.88);
  border: 1px solid #cbd5e1;
  border-radius: 22px;
  color: #334155;
  box-shadow: inset 0 0 36px rgba(148,163,184,.28);
}
.c3d-f-front  { transform: translateZ(70px); }
.c3d-f-back   { transform: rotateY(180deg) translateZ(70px); }
.c3d-f-right  { transform: rotateY(90deg) translateZ(70px); }
.c3d-f-left   { transform: rotateY(-90deg) translateZ(70px); }
.c3d-f-top    { transform: rotateX(90deg) translateZ(70px); }
.c3d-f-bottom { transform: rotateX(-90deg) translateZ(70px); }
.c3d-cube-shadow {
  width: 130px; height: 26px;
  margin: 46px auto 0;
  border-radius: 50%;
  background: rgba(15,23,42,.22);
  filter: blur(14px);
  animation: c3d-shadow 6s ease-in-out infinite;
}
@keyframes c3d-shadow {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%      { transform: scale(.78); opacity: .6; }
}

/* ---------- Tilt cards ---------- */
.c3d-wrap { perspective: 1200px; }
.c3d-card {
  position: relative;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .25s ease-out, box-shadow .3s ease;
  will-change: transform;
}
.c3d-card-light {
  box-shadow:
    0 1px 0 #ffffff inset,
    0 2px 0 #e2e8f0,
    0 4px 0 #f1f5f9,
    0 24px 48px -18px rgba(15,23,42,.22),
    0 8px 16px -8px rgba(15,23,42,.08);
}
.c3d-card-light:hover {
  box-shadow:
    0 1px 0 #ffffff inset,
    0 2px 0 #e2e8f0,
    0 4px 0 #f1f5f9,
    0 36px 64px -20px rgba(15,23,42,.3),
    0 12px 24px -10px rgba(15,23,42,.12);
}
.c3d-card-dark {
  box-shadow:
    0 1px 0 rgba(255,255,255,.08) inset,
    0 3px 0 #020617,
    0 6px 0 #0f172a,
    0 30px 56px -16px rgba(15,23,42,.55);
}
.c3d-glare {
  position: absolute; inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  transition: opacity .3s ease;
  background: radial-gradient(circle at var(--gx, 50%) var(--gy, 0%), rgba(255,255,255,.7), transparent 55%);
}
.c3d-card-dark .c3d-glare {
  background: radial-gradient(circle at var(--gx, 50%) var(--gy, 0%), rgba(255,255,255,.14), transparent 55%);
}
.c3d-card:hover .c3d-glare { opacity: 1; }

/* depth layers for direct children of a tilt card */
.c3d-z1 { transform: translateZ(14px); }
.c3d-z2 { transform: translateZ(24px); }
.c3d-z3 { transform: translateZ(36px); }

/* ---------- 3D icon tile ---------- */
.c3d-tile {
  background: linear-gradient(145deg, #ffffff, #f1f5f9);
  box-shadow:
    0 2px 0 #cbd5e1,
    0 8px 14px -6px rgba(15,23,42,.25),
    inset 0 1px 0 #ffffff;
}

/* ---------- Brand social cards ---------- */
.c3d-social {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  box-shadow:
    0 4px 0 var(--rim),
    0 12px 20px -10px rgba(15,23,42,.2);
  transition:
    transform .2s ease,
    box-shadow .2s ease,
    border-color .2s ease,
    background .2s ease;
}
.c3d-social:hover {
  transform: translateY(-4px);
  border-color: var(--brand);
  background: linear-gradient(180deg, #ffffff 30%, var(--soft));
  box-shadow:
    0 8px 0 var(--rim),
    0 22px 30px -12px var(--glow);
}
.c3d-social:active {
  transform: translateY(3px);
  box-shadow:
    0 1px 0 var(--rim),
    0 4px 8px -4px var(--glow);
}
.c3d-social-tile {
  background: var(--bg);
  color: #ffffff;
  box-shadow:
    0 4px 0 var(--edge),
    0 10px 16px -6px var(--glow),
    inset 0 1px 0 rgba(255,255,255,.35);
  transition: transform .25s ease;
}
.c3d-social:hover .c3d-social-tile {
  transform: translateY(-2px) scale(1.07) rotate(-4deg);
}
.c3d-social-arrow { transition: transform .2s ease, color .2s ease; }
.c3d-social:hover .c3d-social-arrow {
  color: var(--brand);
  transform: translate(2px, -2px);
}

/* ---------- 3D dark button ---------- */
.c3d-btn {
  box-shadow:
    0 1px 0 rgba(255,255,255,.12) inset,
    0 6px 0 #020617,
    0 16px 26px -8px rgba(15,23,42,.5);
  transition: transform .15s ease, box-shadow .15s ease, background-color .2s ease;
}
.c3d-btn:hover {
  transform: translateY(-2px);
  box-shadow:
    0 1px 0 rgba(255,255,255,.12) inset,
    0 8px 0 #020617,
    0 22px 30px -8px rgba(15,23,42,.55);
}
.c3d-btn:active {
  transform: translateY(5px);
  box-shadow:
    0 1px 0 rgba(255,255,255,.12) inset,
    0 1px 0 #020617,
    0 4px 8px -2px rgba(15,23,42,.4);
}

/* ---------- Mini 3D pill link ---------- */
.c3d-pill {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: 0 4px 0 #cbd5e1, 0 12px 18px -10px rgba(15,23,42,.25);
  transition: transform .2s ease, box-shadow .2s ease;
}
.c3d-pill:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 0 #cbd5e1, 0 18px 24px -10px rgba(15,23,42,.3);
}
.c3d-pill:active {
  transform: translateY(3px);
  box-shadow: 0 1px 0 #cbd5e1;
}

/* ---------- Inset inputs ---------- */
.c3d-field {
  box-shadow:
    inset 0 2px 5px rgba(15,23,42,.07),
    0 1px 0 #ffffff;
  transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease;
}
.c3d-field:focus {
  transform: translateY(-2px);
  box-shadow:
    inset 0 2px 5px rgba(15,23,42,.05),
    0 10px 18px -10px rgba(15,23,42,.25);
}

/* ---------- Status ping ---------- */
@keyframes c3d-ping {
  0%   { transform: scale(1); opacity: .7; }
  100% { transform: scale(2.8); opacity: 0; }
}
.c3d-ping { animation: c3d-ping 1.8s ease-out infinite; }

/* ---------- Reduced motion ---------- */
@media (prefers-reduced-motion: reduce) {
  .c3d-reveal, .c3d-scene, .c3d-cube, .c3d-cube-shadow, .c3d-ping {
    animation: none !important;
  }
  .c3d-card, .c3d-social, .c3d-social-tile, .c3d-social-arrow,
  .c3d-btn, .c3d-pill, .c3d-field {
    transition: none !important;
  }
}
`;

/* ------------------------------------------------------------------ */
/* TILT CARD                                                           */
/* ------------------------------------------------------------------ */
function TiltCard({
  children,
  className = "",
  intensity = 6,
  variant = "light",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  variant?: "light" | "dark";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * intensity * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * intensity * 2}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div
      className="c3d-wrap c3d-reveal"
      style={{ ["--d" as string]: `${delay}s` }}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`c3d-card ${
          variant === "dark" ? "c3d-card-dark" : "c3d-card-light"
        } ${className}`}
      >
        <div className="c3d-glare" />
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */
export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject || `Message from ${form.name}`
    );

    const body = encodeURIComponent(
      `Hello Lintang,\n\n${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const fieldClass =
    "c3d-field w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-400 focus:bg-white";

  return (
    <main className="min-h-screen bg-[#f8fafc] overflow-x-hidden">
      <style>{css}</style>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="c3d-floor">
          <div className="c3d-floor-grid" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-16 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-3xl c3d-reveal">
            <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 mb-6">
              <MessageSquare size={15} />
              Get in touch
            </div>

            <h1 className="c3d-title text-5xl md:text-7xl font-semibold tracking-tight leading-tight text-slate-950">
              Let's talk
              <span className="text-slate-400">.</span>
            </h1>

            <p className="mt-8 text-base md:text-lg text-slate-500 leading-8 max-w-2xl">
              Have an idea, opportunity, project, or simply want to connect?
              My inbox is always open for meaningful conversations.
            </p>
          </div>

          {/* 3D CUBE */}
          <div
            className="hidden md:block shrink-0 c3d-reveal"
            style={{ ["--d" as string]: "0.2s" }}
            aria-hidden="true"
          >
            <div className="c3d-scene">
              <div className="c3d-cube">
                <div className="c3d-face c3d-f-front">
                  <Mail size={44} strokeWidth={1.5} />
                </div>
                <div className="c3d-face c3d-f-back">
                  <Send size={44} strokeWidth={1.5} />
                </div>
                <div className="c3d-face c3d-f-right">
                  <MessageSquare size={44} strokeWidth={1.5} />
                </div>
                <div className="c3d-face c3d-f-left">
                  <MapPin size={44} strokeWidth={1.5} />
                </div>
                <div className="c3d-face c3d-f-top">
                  <Code2 size={44} strokeWidth={1.5} />
                </div>
                <div className="c3d-face c3d-f-bottom">
                  <BriefcaseBusiness size={44} strokeWidth={1.5} />
                </div>
              </div>
            </div>
            <div className="c3d-cube-shadow" />
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24 pt-4">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8">

          {/* LEFT SIDE */}
          <div className="space-y-6">

            {/* CONTACT INFORMATION */}
            <TiltCard
              className="bg-white border border-slate-200 rounded-3xl p-8"
              intensity={5}
              delay={0.1}
            >
              <p className="c3d-z1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Contact information
              </p>

              <h2 className="c3d-z2 text-2xl font-semibold tracking-tight mt-4">
                Find me here.
              </h2>

              <p className="c3d-z1 text-sm text-slate-500 leading-7 mt-4">
                Feel free to reach out through email or connect with me
                on professional platforms.
              </p>

              {/* EMAIL */}
              <div className="c3d-z2 mt-8">
                <div className="flex items-start gap-4">
                  <div className="c3d-tile w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                    <Mail size={19} className="text-slate-700" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">
                      Email
                    </p>

                    <a
                      href={`mailto:${EMAIL}`}
                      className="text-sm text-slate-500 hover:text-slate-900 transition break-all mt-2 block"
                    >
                      {EMAIL}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="c3d-pill inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 rounded-lg px-3 py-1.5 mt-4"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied!" : "Copy email"}
                    </button>
                  </div>
                </div>
              </div>

              {/* LOCATION */}
              <div className="c3d-z2 mt-7">
                <div className="flex items-start gap-4">
                  <div className="c3d-tile w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin size={19} className="text-slate-700" />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Location
                    </p>

                    <p className="text-sm text-slate-500 mt-2">
                      Batam, Indonesia
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* SOCIAL LINKS */}
            <TiltCard
              className="bg-white border border-slate-200 rounded-3xl p-8"
              intensity={3}
              delay={0.2}
            >
              <div className="c3d-z2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Social profiles
                </p>

                <h2 className="text-2xl font-semibold tracking-tight mt-4">
                  Let's connect.
                </h2>

                <p className="text-sm text-slate-500 leading-7 mt-3">
                  Find me across different platforms. I'm always happy
                  to connect, share ideas, and meet new people.
                </p>
              </div>

              <div className="c3d-z1 grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="c3d-social group flex flex-col gap-4 p-4 rounded-2xl"
                    style={
                      {
                        "--brand": social.brand,
                        "--bg": social.bg,
                        "--edge": social.edge,
                        "--soft": social.soft,
                        "--rim": social.rim,
                        "--glow": social.glow,
                      } as React.CSSProperties
                    }
                  >
                    <div className="flex items-start justify-between">
                      <div
                        className="c3d-social-tile w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={
                          "iconFx" in social && social.iconFx
                            ? { filter: social.iconFx }
                            : undefined
                        }
                      >
                        <SocialIcon name={social.icon} />
                      </div>

                      <span className="c3d-social-arrow text-slate-400">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {social.name}
                      </p>

                      <p className="text-xs text-slate-500 mt-1 leading-5">
                        {social.handle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </TiltCard>

            {/* AVAILABILITY */}
            <TiltCard
              className="bg-slate-900 rounded-3xl p-8 text-white"
              variant="dark"
              intensity={7}
              delay={0.3}
            >
              <div className="c3d-z2 flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="c3d-ping absolute inset-0 bg-emerald-400 rounded-full" />
                  <span className="relative w-2 h-2 bg-emerald-400 rounded-full" />
                </span>

                <p className="text-xs tracking-wide text-slate-300">
                  OPEN TO OPPORTUNITIES
                </p>
              </div>

              <h3 className="c3d-z3 text-xl font-semibold mt-5">
                Let's create something meaningful.
              </h3>

              <p className="c3d-z1 text-sm text-slate-400 leading-7 mt-4">
                Open to collaborations, projects, learning opportunities,
                and conversations around technology and innovation.
              </p>

              <div className="c3d-z2 flex flex-wrap gap-2 mt-6">
                {["Collaboration", "Projects", "Technology", "Networking"].map(
                  (item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-full border border-slate-700 text-xs text-slate-300"
                      style={{
                        boxShadow:
                          "0 3px 0 #020617, inset 0 1px 0 rgba(255,255,255,.06)",
                      }}
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </TiltCard>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <TiltCard
            className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 h-fit"
            intensity={1.5}
            delay={0.15}
          >

            {/* FORM HEADER */}
            <div className="c3d-z1 mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Send a message
              </p>

              <h2 className="text-2xl font-semibold tracking-tight mt-4">
                I'd love to hear from you.
              </h2>

              <p className="text-sm text-slate-500 mt-3 leading-7">
                Fill out the form below and your email application
                will open with the message prepared.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* NAME */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Your name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className={fieldClass}
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className={fieldClass}
                />
              </div>

              {/* SUBJECT */}
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  required
                  className={fieldClass}
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-2"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  rows={6}
                  className={`${fieldClass} resize-y`}
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="c3d-btn w-full flex items-center justify-center gap-2 bg-slate-900 text-white rounded-xl px-6 py-4 text-sm font-medium hover:bg-slate-800"
              >
                Send message
                <Send size={16} />
              </button>

              {/* NOTE */}
              <p className="text-xs text-slate-400 leading-6 text-center">
                This form uses your email application to send a message.
              </p>
            </form>
          </TiltCard>
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-400">
                A little reminder
              </p>

              <h2 className="text-2xl font-semibold tracking-tight mt-3">
                Good things start with a conversation.
              </h2>
            </div>

            <a
              href={`mailto:${EMAIL}`}
              className="c3d-pill inline-flex items-center gap-2 text-sm font-medium text-slate-900 rounded-xl px-5 py-3"
            >
              Email me directly
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}