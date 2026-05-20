import { motion } from "framer-motion";

function Stars({ rating }) {
  return (
    <span className="flex items-center gap-1 text-[13px]">
      <span className="text-orange-400">{"★".repeat(Math.floor(rating))}</span>
      <span className="text-gray-200">{"★".repeat(5 - Math.floor(rating))}</span>
      <span className="text-[#9CA3AF] text-[12px] ml-0.5">{rating}</span>
    </span>
  );
}

export default function StayCard({ stay }) {
  const { name, location, price, rating, image } = stay;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex overflow-hidden rounded-2xl bg-white cursor-pointer
        shadow-[0_4px_20px_rgba(0,0,0,0.07)]
        hover:shadow-[0_18px_55px_rgba(0,0,0,0.13)]
        border border-gray-100"
      style={{ height: 120 }}
    >
      {/* Thumbnail */}
      <div className="w-[130px] flex-none overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col justify-center px-4 py-3 flex-1 min-w-0">
        <p className="font-bold text-[15px] text-[#1E1E1E] mb-1 truncate">{name}</p>
        <p className="text-[#6B7280] text-[13px] mb-2">📍 {location}</p>
        <div className="flex items-center justify-between">
          <Stars rating={rating} />
          <span className="text-[#1A6B3C] font-bold text-[14px]">{price}</span>
        </div>
      </div>
    </motion.div>
  );
}
