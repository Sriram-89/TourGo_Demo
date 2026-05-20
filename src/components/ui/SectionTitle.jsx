import { motion } from "framer-motion";
import { fadeUp } from "../../constants/animations";

/**
 * SectionTitle
 * Props:
 *  - tag        (string)  — pill tag text above the heading
 *  - title      (string)  — main heading (can include JSX for color spans)
 *  - subtitle   (string)  — grey subtext below
 *  - dark       (boolean) — switch to light-on-dark mode
 *  - center     (boolean) — text alignment
 */
export default function SectionTitle({
  tag,
  title,
  subtitle,
  dark = false,
  center = true,
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`${center ? "text-center" : ""} mb-14`}
    >
      {tag && (
        <span
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase mb-5
            ${
              dark
                ? "bg-green-400/15 border border-green-400/30 text-green-400"
                : "bg-[#EAF7F0] border border-[rgba(26,107,60,0.2)] text-[#15543A]"
            }`}
        >
          {tag}
        </span>
      )}

      <h2
        className={`text-[42px] md:text-[52px] font-extrabold leading-[1.1] tracking-tight mt-2
          ${dark ? "text-white" : "text-[#1E1E1E]"}`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-[17px] leading-relaxed max-w-lg ${center ? "mx-auto" : ""}
            ${dark ? "text-white/50" : "text-[#6B7280]"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
