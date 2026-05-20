import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";
import { fadeUp, staggerContainer } from "../constants/animations";

const TRANSPORT_OPTIONS = [
  {
    emoji: "🚌",
    name: "Bus",
    description: "Local & interstate routes across India",
    badge: "Eco-friendly",
    badgeBg: "#EAF7F0",
    badgeText: "#15543A",
    from: "₹150",
  },
  {
    emoji: "🚂",
    name: "Train",
    description: "Scenic rail journeys to every corner",
    badge: "Most Popular",
    badgeBg: "#EAF7F0",
    badgeText: "#15543A",
    from: "₹250",
  },
  {
    emoji: "✈️",
    name: "Flights",
    description: "Quick city hops, best fares",
    badge: "Fastest",
    badgeBg: "#FFF4ED",
    badgeText: "#9A3412",
    from: "₹1,800",
  },
];

function TransportCard({ option, index }) {
  const { emoji, name, description, badge, badgeBg, badgeText, from } = option;

  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.35 }}
      className="bg-white rounded-3xl p-9 text-center cursor-pointer
        border-2 border-[#F0FDF4]
        hover:border-[#1A6B3C]
        shadow-[0_4px_20px_rgba(0,0,0,0.05)]
        hover:shadow-[0_24px_70px_rgba(26,107,60,0.15)]
        transition-all duration-350"
    >
      <div className="text-[52px] mb-5 leading-none">{emoji}</div>

      <span
        className="inline-block text-[10px] font-bold px-3 py-1 rounded-full mb-4"
        style={{ background: badgeBg, color: badgeText }}
      >
        {badge}
      </span>

      <h3 className="text-[24px] font-extrabold text-[#1E1E1E] mb-2">{name}</h3>
      <p className="text-[#6B7280] text-[14px] mb-4 leading-relaxed">{description}</p>
      <p className="text-[#1A6B3C] font-bold text-[15px] mb-6">From {from}</p>

      <Button variant="outline" fullWidth>
        Search {name}
      </Button>
    </motion.div>
  );
}

export default function TransportSection() {
  return (
    <section className="py-28 px-6 md:px-12 bg-white">
      <div className="max-w-[1100px] mx-auto">
        <SectionTitle
          tag="🚀 Transport"
          title={<>Get There <span className="text-[#1A6B3C]">Your Way</span></>}
          subtitle="Book buses, trains, and flights — all in one place"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {TRANSPORT_OPTIONS.map((opt, i) => (
            <TransportCard key={opt.name} option={opt} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
