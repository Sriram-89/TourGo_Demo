import { motion } from "framer-motion";

function StarRating({ rating }) {
  return (
    <span className="flex items-center gap-1 text-[13px]">
      <span className="text-orange-400">{"★".repeat(Math.floor(rating))}</span>
      <span className="text-gray-300">{"★".repeat(5 - Math.floor(rating))}</span>
      <span className="text-gray-400 text-[12px] ml-0.5">{rating}</span>
    </span>
  );
}

export default function GemCard({ gem }) {
  const { name, location, description, rating, distance, image } = gem;

  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="flex-none w-[300px] rounded-3xl overflow-hidden relative cursor-pointer group
        shadow-[0_4px_20px_rgba(0,0,0,0.08)]
        hover:shadow-[0_28px_80px_rgba(0,0,0,0.18)]"
    >
      {/* Image */}
      <div className="h-[230px] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,20,12,0.92)] via-[rgba(5,20,12,0.2)] to-transparent" />

      {/* Badge */}
      <div className="absolute top-4 left-4">
        <span className="inline-flex items-center gap-1 bg-[#FFF4ED]/90 backdrop-blur-sm text-[#9A3412] text-[10px] font-bold px-3 py-1.5 rounded-full border border-orange-200/40">
          💎 Hidden Gem
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-white font-bold text-[17px] mb-1 leading-snug">{name}</p>
        <p className="text-white/65 text-[13px] mb-3 leading-snug">{description}</p>
        <div className="flex items-center justify-between">
          <StarRating rating={rating} />
          <span className="text-white/60 text-[12px]">
            📍 {distance} · {location}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
