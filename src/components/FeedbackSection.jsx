import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";
import { fadeUp } from "../constants/animations";

export default function FeedbackSection() {
  const [feedback, setFeedback] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (feedback.trim()) setSent(true);
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-12 bg-white">
      <div className="max-w-[620px] mx-auto text-center">
        <SectionTitle
          tag="💡 Your Ideas Matter"
          title={<>Share Your <span className="text-[#1A6B3C]">Suggestion</span></>}
          subtitle="Help us discover more hidden gems and improve TourGo for every traveler."
        />

        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
              className="bg-[#EAF7F0] border border-[rgba(26,107,60,0.25)] rounded-3xl py-14 px-8"
            >
              <p className="text-[44px] mb-4">🙏</p>
              <p className="font-extrabold text-[22px] text-[#1A6B3C] mb-3">Thank you!</p>
              <p className="text-[#6B7280] text-[16px] leading-relaxed">
                Your suggestion helps us build a better TourGo for every traveler.
              </p>
              <button
                onClick={() => { setSent(false); setFeedback(""); }}
                className="mt-6 text-[#1A6B3C] text-[14px] font-semibold underline underline-offset-2 cursor-pointer bg-transparent border-none"
              >
                Send another suggestion
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-3xl p-9"
            >
              <textarea
                rows={5}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share your idea, suggestion, or a hidden gem you know about…"
                className="w-full px-5 py-4 border border-[#E5E7EB] rounded-2xl
                  font-poppins text-[14px] text-[#1E1E1E] bg-white
                  outline-none resize-none mb-4
                  focus:border-[#1A6B3C] focus:shadow-[0_0_0_4px_rgba(26,107,60,0.08)]
                  transition-all duration-250 placeholder:text-[#9CA3AF]"
              />
              <Button
                variant="green"
                fullWidth
                onClick={handleSubmit}
                className="!py-4 !text-[16px]"
              >
                Submit Suggestion ✓
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
