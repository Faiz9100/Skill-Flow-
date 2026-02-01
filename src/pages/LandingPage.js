import React, { useEffect, useState } from "react";
import { Navigation } from "../components/Navigation";
import { LoginModal } from "../components/LoginModal";
import { CareerTrajectory } from "../components/CareerTrajectory";
import { MentorshipSection } from "../components/MentorshipSection";
import { InternshipsSection } from "../components/InternshipsSection";
import { ComparisonTable } from "../components/ComparisonTable";
import { PricingSection } from "../components/PricingSection";
import { ChatbotWidget } from "../components/ChatbotWidget";
import { Footer } from "../components/Footer";
import { FeaturesSection } from "../components/FeaturesSection";
import { Hero } from "../components/Hero"; // Replaced LandingFeatures
import { LearningPathsSection } from "../components/LearningPathsSection";


export function LandingPage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Force logout when visiting landing page
  useEffect(() => {
    if (localStorage.getItem("user")) {
      localStorage.removeItem("user");
    }
  }, []);

  return (
    <div className="landing-page">
      <Navigation onLoginClick={() => setIsLoginOpen(true)} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />

      {/* Replaced InterestQuiz with LandingFeatures and LearningPathsSection */}

      {/* Replaced LandingFeatures with Hero */}
      <Hero />
      <FeaturesSection />
      <LearningPathsSection />

      <CareerTrajectory />
      <MentorshipSection />
      <InternshipsSection />
      <ComparisonTable />
      <PricingSection />
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
