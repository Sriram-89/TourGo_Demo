import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { chatPopVariant } from "../constants/animations";

const AI_RESPONSES = [
  "That sounds amazing! I'd suggest exploring some hidden gems nearby — far away from tourist crowds.",
  "Great choice! I can find you local homestays, hidden trails, and authentic food spots in that area.",
  "Interesting! Let me plan a personalised itinerary with local experiences you won't find on mainstream apps.",
  "Perfect! I'll include off-beat spots, local guides, and authentic stays. Want me to generate a full trip plan?",
];

function TypingDots() {
  return (
    <div
      className="inline-flex items-center gap-1 bg-[#EAF7F0] rounded-[18px_18px_18px_4px] px-3.5 py-2.5"
    >
      <span className="dot-bounce" />
      <span className="dot-bounce" />
      <span className="dot-bounce" />
    </div>
  );
}

function ChatMessage({ msg }) {
  const isAI = msg.role === "ai";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className={`max-w-[85%] text-[13px] leading-relaxed px-3.5 py-2.5 ${
        isAI
          ? "bg-[#EAF7F0] text-[#1E1E1E] rounded-[18px_18px_18px_4px] self-start"
          : "bg-gradient-to-br from-[#1A6B3C] to-[#27A55E] text-white rounded-[18px_18px_4px_18px] self-end ml-auto"
      }`}
    >
      {msg.text}
    </motion.div>
  );
}

export default function FloatingChatbot() {
  const [open, setOpen]       = useState(false);
  const [input, setInput]     = useState("");
  const [typing, setTyping]   = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hey! I'm your TourGo AI. Where would you like to explore today? 🌿" },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((p) => [...p, { role: "user", text }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages((p) => [
        ...p,
        {
          role: "ai",
          text: AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)],
        },
      ]);
    }, 1400);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[1000]">
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chatbox"
            variants={chatPopVariant}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute bottom-[72px] right-0 w-[340px] overflow-hidden rounded-3xl
              shadow-[0_24px_80px_rgba(0,0,0,0.22)]"
            style={{
              background: "rgba(255,255,255,0.96)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(26,107,60,0.15)",
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#1A6B3C] to-[#27A55E] px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-[18px]">
                  🧭
                </div>
                <div>
                  <p className="text-white font-bold text-[14px]">TourGo AI</p>
                  <p className="text-white/65 text-[11px]">Your travel companion</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 bg-white/15 hover:bg-white/25 rounded-full flex items-center justify-center
                  text-white text-[18px] leading-none cursor-pointer border-none transition-colors"
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div className="h-[240px] overflow-y-auto p-4 flex flex-col gap-2.5">
              {messages.map((msg, i) => (
                <ChatMessage key={i} msg={msg} />
              ))}
              {typing && <TypingDots />}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div
              className="p-3 flex gap-2"
              style={{ borderTop: "1px solid #F0F4F2" }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about hidden gems…"
                className="flex-1 px-3.5 py-2.5 border border-[#E5E7EB] rounded-xl text-[13px]
                  font-poppins outline-none transition-all duration-250
                  focus:border-[#1A6B3C] focus:shadow-[0_0_0_3px_rgba(26,107,60,0.1)]
                  bg-[#F9FAFB] text-[#1E1E1E] placeholder:text-[#9CA3AF]"
              />
              <button
                onClick={send}
                className="bg-gradient-to-br from-[#1A6B3C] to-[#27A55E] text-white px-4 rounded-xl
                  text-[14px] cursor-pointer border-none font-bold
                  hover:shadow-[0_4px_16px_rgba(26,107,60,0.4)] transition-shadow"
              >
                ↑
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB button */}
      <div className="relative">
        {/* Ping ring */}
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#1A6B3C] animate-ping opacity-60" />
        )}

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setOpen((v) => !v)}
          className="relative w-14 h-14 bg-gradient-to-br from-[#1A6B3C] to-[#27A55E]
            rounded-full flex items-center justify-center text-[22px] cursor-pointer border-none
            shadow-[0_8px_30px_rgba(26,107,60,0.5)]"
        >
          {open ? "×" : "🧭"}
        </motion.button>

        {/* Tooltip */}
        <AnimatePresence>
          {!open && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-[66px] right-0 bg-gradient-to-r from-[#1A6B3C] to-[#27A55E]
                text-white text-[12px] font-bold px-3.5 py-1.5 rounded-full whitespace-nowrap
                shadow-[0_4px_20px_rgba(26,107,60,0.35)]"
            >
              Ask TourGo AI ✦
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
