import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";
import { fadeUp, staggerContainer } from "../constants/animations";
import { useTransparentLogo } from "../hooks/useTransparentLogo";

/* ── Floating particle canvas ──────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.35,
      dy: -(Math.random() * 0.4 + 0.15),
      alpha: Math.random() * 0.45 + 0.1,
      color: Math.random() > 0.6 ? "#4ADE80" : "#F97316",
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
      });
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

/* ── Branded location pin with TourGo logo + glass circle ──────── */
function LocationPin({ logoDataUrl }) {
  return (
    <div className="relative" style={{ width: "100%", maxWidth: 340 }}>
      {/* ── Outer drop-shadow wrapper ── */}
      <svg
        viewBox="0 0 340 420"
        style={{
          width: "100%",
          filter: "drop-shadow(0 32px 64px rgba(10,31,18,0.55)) drop-shadow(0 8px 24px rgba(26,107,60,0.4))",
          position: "relative",
          zIndex: 1,
        }}
      >
        <defs>
          {/* ── Ambient glow gradient ── */}
          <radialGradient id="pinAmbient" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="rgba(74,222,128,0.22)" />
            <stop offset="100%" stopColor="rgba(10,31,18,0)" />
          </radialGradient>

          {/* ── Pin body gradient — deeper, more 3-D ── */}
          <linearGradient id="pinBody" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%"   stopColor="#2ECC71" />
            <stop offset="40%"  stopColor="#1A6B3C" />
            <stop offset="100%" stopColor="#071810" />
          </linearGradient>

          {/* ── Pin inner fill (inside clip) ── */}
          <linearGradient id="pinInner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor="#1A5E38" />
            <stop offset="100%" stopColor="#0A2416" />
          </linearGradient>

          {/* ── Glass circle radial ── */}
          <radialGradient id="glassCircle" cx="38%" cy="32%" r="60%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.92)" />
            <stop offset="60%"  stopColor="rgba(255,255,255,0.78)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.58)" />
          </radialGradient>

          {/* ── Glass circle glow halo ── */}
          <radialGradient id="glassHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.35)" />
            <stop offset="70%"  stopColor="rgba(255,255,255,0.10)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>

          {/* ── Clip: pin shape ── */}
          <clipPath id="pinShapeClip">
            <path d="M170 18 C92 18 40 76 40 150 C40 224 132 308 170 348 C208 308 300 224 300 150 C300 76 248 18 170 18 Z" />
          </clipPath>

          {/* ── Glass blur filter ── */}
          <filter id="glassBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blurred" />
            <feMerge>
              <feMergeNode in="blurred" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* ── Glow ring filter for the glass circle ── */}
          <filter id="circleGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="glow" />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* ── Pin edge highlight ── */}
          <linearGradient id="pinShine" x1="0%" y1="0%" x2="40%" y2="100%">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.28)" />
            <stop offset="50%"  stopColor="rgba(255,255,255,0.06)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* ── Ambient outer glow ── */}
        <ellipse cx="170" cy="190" rx="148" ry="148" fill="url(#pinAmbient)" />

        {/* ── Ground shadow ── */}
        <ellipse cx="170" cy="378" rx="66" ry="16"
          fill="rgba(0,0,0,0.28)" />

        {/* ── Pin body ── */}
        <path
          d="M170 18 C92 18 40 76 40 150 C40 224 132 308 170 348 C208 308 300 224 300 150 C300 76 248 18 170 18 Z"
          fill="url(#pinBody)"
        />

        {/* ── Pin inner darker fill (depth) ── */}
        <g clipPath="url(#pinShapeClip)">
          <rect x="40" y="18" width="260" height="330" fill="url(#pinInner)" opacity="0.55" />
        </g>

        {/* ── Glass halo ring (outermost glow) ── */}
        <circle cx="170" cy="148" r="106" fill="url(#glassHalo)" filter="url(#circleGlow)" />

        {/* ── Glass circle base ── */}
        <circle
          cx="170"
          cy="148"
          r="96"
          fill="url(#glassCircle)"
          filter="url(#glassBlur)"
          opacity="0.93"
        />

        {/* ── Glass rim highlight (top-left shine) ── */}
        <ellipse cx="148" cy="122" rx="40" ry="22"
          fill="rgba(255,255,255,0.55)"
          transform="rotate(-25 148 122)"
          opacity="0.7"
        />

        {/* ── Glass rim stroke ── */}
        <circle
          cx="170"
          cy="148"
          r="96"
          fill="none"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.5"
        />

        {/* ── TourGo logo — black bg stripped via canvas, centered on glass circle ── */}
        {logoDataUrl && (
          <foreignObject x="66" y="44" width="208" height="208">
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={logoDataUrl}
                alt="TourGo"
                style={{
                  width: "172px",
                  height: "172px",
                  objectFit: "contain",
                  filter:
                    "drop-shadow(0 6px 18px rgba(0,0,0,0.28)) drop-shadow(0 2px 6px rgba(0,0,0,0.18))",
                }}
              />
            </div>
          </foreignObject>
        )}

        {/* ── Pin body edge shine ── */}
        <path
          d="M170 18 C92 18 40 76 40 150 C40 224 132 308 170 348 C208 308 300 224 300 150 C300 76 248 18 170 18 Z"
          fill="none"
          stroke="url(#pinShine)"
          strokeWidth="2.5"
        />

        {/* ── Orange accent sparkles ── */}
        <circle cx="52"  cy="62"  r="5"   fill="#F97316" style={{ animation: "glow 2s ease-in-out infinite" }} />
        <circle cx="295" cy="90"  r="3.5" fill="#F97316" style={{ animation: "glow 2.5s 0.5s ease-in-out infinite" }} />
        <circle cx="62"  cy="172" r="3"   fill="#FFD700" style={{ animation: "glow 1.8s 1s ease-in-out infinite" }} />
        <circle cx="306" cy="52"  r="4"   fill="#FFD700" style={{ animation: "glow 2.2s 0.3s ease-in-out infinite" }} />
        <circle cx="138" cy="30"  r="2.5" fill="#4ADE80" style={{ animation: "glow 2.8s 0.8s ease-in-out infinite" }} />
        <circle cx="240" cy="36"  r="2"   fill="#4ADE80" style={{ animation: "glow 2s 1.4s ease-in-out infinite" }} />

        {/* ── Animated route dot ── */}
        <circle cx="44" cy="296" r="6" fill="#F97316" opacity="0.7"
          style={{ animation: "ping2 2s 0.8s ease-out infinite" }} />
        <circle cx="44" cy="296" r="6" fill="#F97316" />
        <path d="M50 296 Q102 316 124 346"
          stroke="#F97316" strokeWidth="1.5" fill="none"
          strokeDasharray="4,4" opacity="0.5" />
      </svg>

      {/* ── Floating plane OUTSIDE the SVG (so emoji renders properly on all browsers) ── */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "-2%",
          fontSize: 28,
          animation: "float2 3.5s ease-in-out infinite",
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 2,
          filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
        }}
      >
        ✈️
      </div>
    </div>
  );
}

/* ── Feature pill ───────────────────────────────────────────────── */
function FeaturePill({ icon, label }) {
  return (
    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/18 rounded-full px-4 py-2">
      <span className="text-[14px]">{icon}</span>
      <span className="text-white/85 text-[12px] font-semibold">{label}</span>
    </div>
  );
}

/* ── Stat chip ──────────────────────────────────────────────────── */
function StatChip({ label, value, valueColor = "#fff", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="glass rounded-2xl px-4 py-3"
      style={{ animation: `float3 4s ${delay}s ease-in-out infinite` }}
    >
      <p className="text-white/65 text-[11px] font-semibold tracking-wide uppercase">{label}</p>
      <p className="font-extrabold text-[22px] leading-tight" style={{ color: valueColor }}>{value}</p>
    </motion.div>
  );
}

/* ── Hero Section ───────────────────────────────────────────────── */
export default function HeroSection() {
  // Strip the black background from the TourGo logo PNG at runtime
  const logoDataUrl = useTransparentLogo("/tourgo-logo.png", 40);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-[90px]"
      style={{
        background: "linear-gradient(140deg,#0A1F12 0%,#0F3322 35%,#1A6B3C 70%,#27A55E 100%)",
      }}
    >
      {/* Particles */}
      <ParticleCanvas />

      {/* Atmospheric glows */}
      <div className="absolute top-[8%] left-[3%] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(249,115,22,0.12),transparent)" }} />
      <div className="absolute bottom-[5%] right-[8%] w-[340px] h-[340px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(39,165,94,0.22),transparent)" }} />
      <div className="absolute top-[30%] right-[20%] w-[260px] h-[260px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle,rgba(74,222,128,0.1),transparent)" }} />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        className="relative max-w-[1200px] mx-auto w-full px-6 md:px-12 py-16
          grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center"
        style={{ zIndex: 2 }}
      >
        {/* ── Left copy ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="flex gap-2 mb-7 flex-wrap">
            <span className="bg-orange-500/20 border border-orange-500/40 text-orange-400 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase">
              ✦ AI Powered Travel
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="text-white text-[72px] md:text-[80px] font-black leading-[0.95] tracking-[-3px] mb-3"
          >
            Tour<span className="text-[#4ADE80]">Go</span>
          </motion.h1>
          <motion.h2
            variants={fadeUp}
            className="text-white/80 text-[24px] md:text-[27px] font-medium mb-5 tracking-tight"
          >
            A Perfect AI Tour Planner
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-white/55 text-[17px] leading-[1.75] mb-10 max-w-[480px]"
          >
            Discover underrated places, hidden gems, local experiences, and
            AI-powered travel plans — crafted just for you.
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={fadeUp} className="flex gap-3 mb-12 flex-wrap">
            <Button variant="orange" onClick={() => scrollTo("hidden-gems")}>
              🔍 Explore Hidden Gems
            </Button>
            <Button variant="ghost" onClick={() => scrollTo("ai-planner")}>
              ✦ Plan With AI
            </Button>
          </motion.div>

          {/* Feature pills */}
          <motion.div variants={fadeUp} className="flex gap-2.5 flex-wrap">
            {[
              ["🤖", "AI Powered"],
              ["🌿", "Local Tourism"],
              ["💎", "Hidden Gems"],
              ["📍", "Nearby Spots"],
            ].map(([icon, label]) => (
              <FeaturePill key={label} icon={icon} label={label} />
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right pin ── */}
        <div className="relative flex justify-center items-center">
          <motion.div
            animate={{ y: [0, -22, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-[360px]"
          >
            <LocationPin logoDataUrl={logoDataUrl} />
          </motion.div>

          {/* Stat chips */}
          <div className="absolute top-[6%] left-[-4%]">
            <StatChip label="Travelers" value="52k+" delay={0.4} />
          </div>
          <div className="absolute bottom-[10%] right-[-6%]">
            <StatChip label="Hidden Gems" value="2.8k+" valueColor="#4ADE80" delay={0.6} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ zIndex: 2 }}
      >
        <p className="text-white/35 text-[10px] font-bold tracking-[3px] uppercase">Scroll</p>
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-white/40 to-transparent rounded-full" />
      </motion.div>

      {/* Keyframes for SVG animations (injected once) */}
      <style>{`
        @keyframes glow { 0%,100%{opacity:0.5} 50%{opacity:1} }
        @keyframes float2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(8deg)} }
        @keyframes float3 { 0%,100%{transform:translateY(0)} 33%{transform:translateY(-8px)} 66%{transform:translateY(-16px)} }
        @keyframes ping2 { 0%{transform:scale(1);opacity:0.8} 100%{transform:scale(2.2);opacity:0} }
      `}</style>
    </section>
  );
}
