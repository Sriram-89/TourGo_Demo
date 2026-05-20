import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import { TESTIMONIALS } from "../data/testimonialData";
import { fadeUp, staggerContainer } from "../constants/animations";

function TestimonialCard({ item, index }) {
  const { name, city, initials, avatarColor, text } = item;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35 }}
      className="cursor-pointer rounded-3xl p-8
        shadow-[0_8px_40px_rgba(0,0,0,0.06)]
        hover:shadow-[0_22px_65px_rgba(0,0,0,0.11)]
        transition-shadow duration-350"
      style={{
        background: "rgba(255,255,255,0.75)",
        backdropFilter: "blur(22px)",
        border: "1px solid rgba(255,255,255,0.88)",
      }}
    >
      {/* Reviewer */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-[15px] text-[#374151] flex-none"
          style={{ background: avatarColor }}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[15px] text-[#1E1E1E]">{name}</p>
          <p className="text-[#6B7280] text-[13px]">📍 {city}</p>
        </div>
        <div className="text-orange-400 text-[16px] tracking-tight flex-none">★★★★★</div>
      </div>

      {/* Quote */}
      <p className="text-[#374151] text-[15px] leading-[1.75] italic">
        &ldquo;{text}&rdquo;
      </p>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="py-28 px-6 md:px-12"
      style={{ background: "#F8FDF9" }}
    >
      <div className="max-w-[1100px] mx-auto">
        <SectionTitle
          tag="💬 Traveler Stories"
          title={<>Real Travelers, <span className="text-[#1A6B3C]">Real Discoveries</span></>}
          subtitle="Thousands of explorers have found their hidden India through TourGo."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.map((item, i) => (
            <TestimonialCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
