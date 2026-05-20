import { motion } from "framer-motion";

/**
 * Button variants: "green" | "orange" | "ghost" | "outline"
 */
export default function Button({
  variant = "green",
  children,
  onClick,
  className = "",
  type = "button",
  fullWidth = false,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold font-poppins rounded-full transition-all duration-300 whitespace-nowrap cursor-pointer select-none";

  const variants = {
    green: `
      bg-gradient-to-br from-[#1A6B3C] to-[#27A55E]
      text-white px-8 py-3.5 text-[15px]
      shadow-[0_8px_30px_rgba(26,107,60,0.35)]
      hover:shadow-[0_18px_50px_rgba(26,107,60,0.45)]
    `,
    orange: `
      bg-gradient-to-br from-[#F97316] to-[#EA580C]
      text-white px-9 py-3.5 text-[16px] font-bold
      shadow-[0_8px_30px_rgba(249,115,22,0.4)]
      hover:shadow-[0_18px_50px_rgba(249,115,22,0.5)]
    `,
    ghost: `
      bg-white/10 border-2 border-white/50
      text-white px-7 py-3 text-[15px]
      backdrop-blur-md
      hover:bg-white/25
    `,
    outline: `
      bg-transparent border-2 border-[#1A6B3C]
      text-[#1A6B3C] px-7 py-3 text-[14px]
      hover:bg-[#1A6B3C] hover:text-white
    `,
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
