import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import GemCard from "./ui/GemCard";
import Button from "./ui/Button";
import { GEMS } from "../data/gemsData";
import { fadeUp } from "../constants/animations";

export default function HiddenGems() {
  return (
    <section id="hidden-gems" className="py-28 bg-white overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        {/* Header row */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 bg-[#EAF7F0] border border-[rgba(26,107,60,0.2)] text-[#15543A] px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4">
              💎 Underrated Gems
            </span>
            <h2 className="text-[#1E1E1E] text-[42px] md:text-[52px] font-extrabold leading-[1.1] tracking-tight">
              Underrated Gems<br />
              <span className="text-[#1A6B3C]">Around You</span>
            </h2>
            <p className="text-[#6B7280] text-[16px] mt-3 max-w-[440px] leading-relaxed">
              Places that locals know. Places nobody talks about. Places that will leave you breathless.
            </p>
          </div>

          <div className="flex-none">
            <Button variant="outline">View All Gems →</Button>
          </div>
        </motion.div>

        {/* Horizontal scroll strip */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.1 }}
          className="gem-scroll"
        >
          {GEMS.map((gem) => (
            <GemCard key={gem.id} gem={gem} />
          ))}
        </motion.div>

        {/* Scroll hint — visible on mobile */}
        <p className="md:hidden text-center text-[#9CA3AF] text-[12px] mt-2 font-medium tracking-wide">
          ← Swipe to explore →
        </p>
      </div>
    </section>
  );
}
