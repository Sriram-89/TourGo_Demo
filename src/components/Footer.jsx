const EXPLORE_LINKS = ["Hidden Gems", "AI Planner", "Local Stays", "Local Food", "Transport"];
const COMPANY_LINKS = ["About TourGo", "Our Mission", "Careers", "Press Kit", "Blog"];
const SOCIAL_ICONS  = ["𝕏", "📘", "📸", "▶️"];

function FooterLink({ label }) {
  return (
    <a
      href="#"
      className="block text-white/50 text-[14px] mb-3 leading-relaxed
        hover:text-white transition-colors duration-200 font-poppins"
    >
      {label}
    </a>
  );
}

function SocialButton({ icon }) {
  return (
    <button
      className="w-10 h-10 rounded-full flex items-center justify-center text-[17px]
        bg-white/10 border border-white/18 cursor-pointer
        hover:bg-white/22 hover:-translate-y-1
        transition-all duration-300"
    >
      {icon}
    </button>
  );
}

function StoreButton({ label }) {
  return (
    <button
      className="bg-[#1A6B3C] text-white rounded-xl px-4 py-2.5 text-[13px] font-semibold
        cursor-pointer hover:bg-[#27A55E] transition-colors duration-200 font-poppins"
    >
      {label}
    </button>
  );
}

export default function Footer() {
  return (
    <footer
      className="px-6 md:px-12 pt-20 pb-8"
      style={{ background: "linear-gradient(135deg,#050F08,#0A1F12,#0F2E1C)" }}
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="flex items-center justify-center flex-none"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.9)",
                  padding: 3,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.25)",
                }}
              >
                <img
                  src="/navbar-icon.png"
                  alt="TourGo"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
              <span className="font-extrabold text-[22px] text-white">TourGo</span>
            </div>

            <p className="text-white/40 text-[14px] leading-[1.8] mb-6 max-w-[270px]">
              Discover places nobody talks about. AI-powered travel for the curious explorer.
            </p>

            {/* Social */}
            <div className="flex gap-2.5 mb-6">
              {SOCIAL_ICONS.map((ic) => (
                <SocialButton key={ic} icon={ic} />
              ))}
            </div>

            {/* App stores */}
            <div className="flex gap-2.5 flex-wrap">
              <StoreButton label="🍎 App Store" />
              <StoreButton label="▶ Google Play" />
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-white font-bold text-[15px] mb-5">Explore</p>
            {EXPLORE_LINKS.map((l) => <FooterLink key={l} label={l} />)}
          </div>

          {/* Company */}
          <div>
            <p className="text-white font-bold text-[15px] mb-5">Company</p>
            {COMPANY_LINKS.map((l) => <FooterLink key={l} label={l} />)}
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-bold text-[15px] mb-5">Contact</p>
            <p className="text-white/45 text-[14px] mb-3">📧 hello@tourgo.in</p>
            <p className="text-white/45 text-[14px] mb-3">📞 +91 98765 43210</p>
            <p className="text-white/45 text-[14px] mb-6">📍 Hyderabad, India</p>

            {/* Early access card */}
            <div
              className="rounded-2xl p-4"
              style={{
                background: "rgba(249,115,22,0.1)",
                border: "1px solid rgba(249,115,22,0.22)",
              }}
            >
              <p className="text-orange-400 font-bold text-[14px] mb-1.5">✦ Early Access</p>
              <p className="text-white/40 text-[12px] leading-relaxed">
                Join 52,000+ travelers discovering hidden India.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <p className="text-white/25 text-[13px]">
            © 2025 TourGo. All rights reserved. Made with 💚 in India.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-white/40 text-[13px] hover:text-white transition-colors font-poppins"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
