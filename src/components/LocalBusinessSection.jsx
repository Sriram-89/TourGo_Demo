import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import { fadeUp, staggerContainer } from "../constants/animations";

const COUNTERS = [
  { key: "t", label: "Happy Travelers",      icon: "🧳", target: 52000 },
  { key: "g", label: "Hidden Gems Listed",   icon: "💎", target: 2800  },
  { key: "b", label: "Local Biz Supported",  icon: "🏪", target: 1400  },
];

const BIZ_ITEMS = [
  { icon: "☕", name: "Local Cafés",   sub: "Authentic brews & stories" },
  { icon: "🏠", name: "Homestays",     sub: "Feel at home everywhere"   },
  { icon: "🎒", name: "Local Guides",  sub: "Know it like a local"      },
  { icon: "🛵", name: "Bike Rentals",  sub: "Ride your own path"        },
  { icon: "🛍️", name: "Local Shops",  sub: "Craft & culture finds"     },
  { icon: "📸", name: "Photo Tours",   sub: "Capture hidden beauty"     },
];

/* ── Animated counter ─────────────────────────────────────────── */
function useCounter(target, started) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 2200;
    const start = Date.now();

    const tick = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      // ease-out-cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target]);

  return value;
}

function CounterCard({ item, started }) {
  const value = useCounter(item.target, started);
  const display = value >= 1000 ? `${(value / 1000).toFixed(1)}k+` : `${value}+`;

  return (
    <div
      className="rounded-3xl p-9 text-center"
      style={{
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
    >
      <div className="text-[38px] mb-3">{item.icon}</div>
      <p className="text-[#4ADE80] text-[44px] font-black tracking-[-2px] leading-none">{display}</p>
      <p className="text-white/50 text-[15px] mt-2">{item.label}</p>
    </div>
  );
}

/* ── Biz Card ─────────────────────────────────────────────────── */
function BizCard({ item, index }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -4 }}
      className="flex items-center gap-4 rounded-2xl p-5 cursor-pointer
        transition-all duration-300
        hover:shadow-[0_14px_45px_rgba(0,0,0,0.2)]"
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1.5px solid rgba(255,255,255,0.09)",
      }}
    >
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center text-[26px] flex-none"
        style={{ background: "rgba(255,255,255,0.08)" }}
      >
        {item.icon}
      </div>
      <div>
        <p className="text-white font-bold text-[15px]">{item.name}</p>
        <p className="text-white/45 text-[13px] mt-0.5">{item.sub}</p>
      </div>
    </motion.div>
  );
}

export default function LocalBusinessSection() {
  const counterRef = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      className="py-28 px-6 md:px-12"
      style={{ background: "linear-gradient(135deg,#0A1F12,#0F3322)" }}
    >
      <div className="max-w-[1100px] mx-auto">
        <SectionTitle
          dark
          tag="🌱 Our Mission"
          title={<>Supporting the <span className="text-[#4ADE80]">Local Economy</span></>}
          subtitle="TourGo helps local businesses and underrated destinations grow through authentic tourism."
        />

        {/* Counters */}
        <div
          ref={counterRef}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {COUNTERS.map((c) => (
            <CounterCard key={c.key} item={c} started={started} />
          ))}
        </div>

        {/* Biz grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
        >
          {BIZ_ITEMS.map((b, i) => (
            <BizCard key={b.name} item={b} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
