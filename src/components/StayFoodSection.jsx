import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import StayCard from "./ui/StayCard";
import FoodCard from "./ui/FoodCard";
import { STAYS } from "../data/staysData";
import { FOODS } from "../data/foodData";
import { fadeUp, staggerContainer } from "../constants/animations";

function ColumnHeader({ emoji, title, badgeBg, badgeText, badge }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-[22px]">{emoji}</span>
      <h3 className="text-[#1E1E1E] font-bold text-[20px]">{title}</h3>
      <span
        className="text-[11px] font-bold px-3 py-1 rounded-full"
        style={{ background: badgeBg, color: badgeText }}
      >
        {badge}
      </span>
    </div>
  );
}

export default function StayFoodSection() {
  return (
    <section id="explore" className="py-28 px-6 md:px-12" style={{ background: "#F8FDF9" }}>
      <div className="max-w-[1200px] mx-auto">
        <SectionTitle
          tag="🏡 Local Experiences"
          title={<>Sleep Local, <span className="text-[#1A6B3C]">Eat Local</span></>}
          subtitle="Authentic stays and flavours handpicked from local communities"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {/* Stays */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <ColumnHeader
              emoji="🏡"
              title="Local Stays"
              badgeBg="#EAF7F0"
              badgeText="#1A6B3C"
              badge="Verified"
            />
            <motion.div className="flex flex-col gap-4">
              {STAYS.map((stay, i) => (
                <motion.div
                  key={stay.id}
                  variants={fadeUp}
                  custom={i}
                >
                  <StayCard stay={stay} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Foods */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <ColumnHeader
              emoji="🍛"
              title="Local Bites"
              badgeBg="#FFF4ED"
              badgeText="#9A3412"
              badge="Hidden Spots"
            />
            <motion.div className="flex flex-col gap-4">
              {FOODS.map((food, i) => (
                <motion.div
                  key={food.id}
                  variants={fadeUp}
                  custom={i}
                >
                  <FoodCard food={food} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
