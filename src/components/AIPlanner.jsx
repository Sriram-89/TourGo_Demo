import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";
import { fadeUp } from "../constants/animations";

/* ── Labelled form field wrapper ──────────────────────────────── */
function Field({ label, children }) {
  return (
    <div>
      <label className="block text-white/55 text-[11px] font-bold tracking-widest uppercase mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}

/* ── Itinerary row ────────────────────────────────────────────── */
const TAG_STYLES = {
  gem:     { bg: "#EAF7F0", text: "#15543A" },
  food:    { bg: "#FFF4ED", text: "#9A3412" },
  stay:    { bg: "#DBEAFE", text: "#1E40AF" },
  guide:   { bg: "#F3E8FF", text: "#6B21A8" },
  culture: { bg: "#FEF3C7", text: "#92400E" },
  arrival: { bg: "#F0FDF4", text: "#166534" },
};

function ItineraryRow({ item, index }) {
  const style = TAG_STYLES[item.type] || TAG_STYLES.arrival;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      className="flex items-start gap-3 bg-white border border-[#E8F5EE] rounded-2xl p-4
        hover:border-[#1A6B3C] hover:shadow-[0_6px_25px_rgba(26,107,60,0.1)]
        transition-all duration-200 cursor-pointer"
    >
      {/* Icon */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-none"
        style={{ background: style.bg }}
      >
        {item.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold text-[14px] text-[#1E1E1E] leading-snug">{item.title}</p>
          <span
            className="text-[10px] font-bold px-2.5 py-1 rounded-full flex-none"
            style={{ background: style.bg, color: style.text }}
          >
            {item.tag}
          </span>
        </div>
        <p className="text-[12px] text-[#9CA3AF] mt-0.5">{item.time}</p>
      </div>
    </motion.div>
  );
}

/* ── Spinner ──────────────────────────────────────────────────── */
function Spinner() {
  return (
    <span
      className="inline-block w-5 h-5 rounded-full border-[2.5px] border-white/30 border-t-white"
      style={{ animation: "spin 0.8s linear infinite" }}
    />
  );
}

/* ── Main AIPlanner ───────────────────────────────────────────── */
export default function AIPlanner() {
  const [form, setForm] = useState({
    dest: "",
    budget: "",
    days: "",
    interests: "",
    style: "Adventure",
  });
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const generate = () => {
    if (!form.dest.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowResult(true);
    }, 1800);
  };

  const ITEMS = [
    { time: "Day 1 · Morning",   title: `Arrive at ${form.dest || "Destination"}`,       icon: "🗺️", type: "arrival", tag: "Start"      },
    { time: "Day 1 · Afternoon", title: "Hidden waterfall hike — locals' secret",         icon: "🌊", type: "gem",     tag: "Hidden Gem" },
    { time: "Day 1 · Evening",   title: "Amma's Thali at a tiny family restaurant",       icon: "🍛", type: "food",    tag: "Local Food" },
    { time: "Day 2 · Morning",   title: "Forest Nest Homestay — sunrise view",            icon: "🏡", type: "stay",    tag: "Local Stay" },
    { time: "Day 2 · Afternoon", title: "Guided trek with a local guide",                 icon: "🎒", type: "guide",   tag: "Experience" },
    { time: "Day 2 · Evening",   title: "Village craft market & golden sunset",           icon: "🌅", type: "culture", tag: "Culture"    },
  ];

  return (
    <section
      id="ai-planner"
      className="py-28 px-6 md:px-12 relative"
      style={{ background: "#FAFFF9" }}
    >
      {/* Soft background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none opacity-30"
        style={{ background: "radial-gradient(ellipse,rgba(26,107,60,0.15),transparent)" }} />

      <div className="max-w-[880px] mx-auto relative">
        {/* Section title */}
        <SectionTitle
          tag="✦ AI Trip Planner"
          title={<>Your Intelligent Travel <span className="text-[#1A6B3C]">Companion</span></>}
          subtitle="Tell our AI where you want to go. It builds a complete personalised itinerary with hidden gems, local food, and authentic stays."
        />

        {/* Planner card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative rounded-[28px] overflow-hidden"
          style={{
            background: "linear-gradient(135deg,#0A1F12,#0F3322,#1A6B3C)",
            boxShadow: "0 40px 120px rgba(0,0,0,0.35)",
          }}
        >
          {/* Decorative blobs */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle,rgba(249,115,22,0.18),transparent)" }} />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full pointer-events-none"
            style={{ background: "radial-gradient(circle,rgba(39,165,94,0.22),transparent)" }} />

          <div className="relative p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-10">
              <span className="inline-block bg-orange-500/15 border border-orange-500/35 text-orange-400 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4">
                ✦ AI Powered
              </span>
              <h2 className="text-white text-[30px] md:text-[36px] font-extrabold leading-tight tracking-tight">
                Plan Your Perfect Trip
              </h2>
              <p className="text-white/50 text-[15px] mt-2">
                Tell us your vibe — our AI builds your ideal journey
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!showResult ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {/* Form grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <Field label="Destination">
                      <input
                        className="tg-input"
                        placeholder="Coorg, Manali, Hampi…"
                        value={form.dest}
                        onChange={(e) => set("dest", e.target.value)}
                      />
                    </Field>

                    <Field label="Budget">
                      <select
                        className="tg-input appearance-none"
                        value={form.budget}
                        onChange={(e) => set("budget", e.target.value)}
                        style={{ color: form.budget ? "#fff" : "rgba(255,255,255,0.35)" }}
                      >
                        <option value="">Select budget</option>
                        <option value="budget">Budget (₹2k–5k/day)</option>
                        <option value="mid">Mid-range (₹5k–12k/day)</option>
                        <option value="premium">Premium (₹12k+/day)</option>
                      </select>
                    </Field>

                    <Field label="Duration (Days)">
                      <input
                        className="tg-input"
                        type="number"
                        placeholder="e.g. 5"
                        min="1"
                        max="30"
                        value={form.days}
                        onChange={(e) => set("days", e.target.value)}
                      />
                    </Field>

                    <Field label="Travel Style">
                      <select
                        className="tg-input appearance-none"
                        value={form.style}
                        onChange={(e) => set("style", e.target.value)}
                      >
                        {["Adventure", "Relaxation", "Cultural", "Nature & Wildlife", "Food & Local"].map(
                          (s) => <option key={s}>{s}</option>
                        )}
                      </select>
                    </Field>
                  </div>

                  <Field label="Interests">
                    <input
                      className="tg-input"
                      placeholder="Hidden gems, waterfalls, local food, photography…"
                      value={form.interests}
                      onChange={(e) => set("interests", e.target.value)}
                    />
                  </Field>

                  <div className="mt-8 text-center">
                    <Button
                      variant="orange"
                      onClick={generate}
                      className="!min-w-[220px] !text-[16px] !py-4"
                    >
                      {loading ? (
                        <span className="flex items-center gap-3">
                          <Spinner /> Generating…
                        </span>
                      ) : (
                        "✦ Generate My Trip"
                      )}
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                >
                  {/* Result header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <p className="text-green-400 text-[12px] font-bold tracking-widest uppercase mb-1">
                        ✓ Itinerary Ready
                      </p>
                      <h3 className="text-white text-[22px] font-bold">
                        {form.dest || "Your Destination"} · {form.days || "2"} Days
                      </h3>
                    </div>
                    <Button
                      variant="orange"
                      onClick={() => setShowResult(false)}
                      className="!py-2.5 !px-5 !text-[13px]"
                    >
                      Regenerate
                    </Button>
                  </div>

                  {/* Itinerary rows */}
                  <div className="flex flex-col gap-3">
                    {ITEMS.map((item, i) => (
                      <ItineraryRow key={i} item={item} index={i} />
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="mt-8 flex gap-3 justify-center flex-wrap">
                    <Button variant="green" className="!py-3 !px-7 !text-[14px]">
                      Download Itinerary
                    </Button>
                    <Button variant="ghost" className="!py-3 !px-6 !text-[14px]">
                      Share Trip
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>
    </section>
  );
}
