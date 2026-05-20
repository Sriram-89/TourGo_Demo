import Navbar              from "./components/Navbar";
import HeroSection         from "./components/HeroSection";
import AIPlanner           from "./components/AIPlanner";
import HiddenGems          from "./components/HiddenGems";
import StayFoodSection     from "./components/StayFoodSection";
import TransportSection    from "./components/TransportSection";
import LocalBusinessSection from "./components/LocalBusinessSection";
import Testimonials        from "./components/Testimonials";
import FeedbackSection     from "./components/FeedbackSection";
import Footer              from "./components/Footer";
import FloatingChatbot     from "./components/FloatingChatbot";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AIPlanner />
        <HiddenGems />
        <StayFoodSection />
        <TransportSection />
        <LocalBusinessSection />
        <Testimonials />
        <FeedbackSection />
      </main>
      <Footer />
      <FloatingChatbot />
    </>
  );
}
