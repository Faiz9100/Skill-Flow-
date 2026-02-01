import { Button } from "./ui/button";
import { ArrowRight, Sparkles, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";

export function Hero({ onGetStarted }) {
  return <div className="hero-section">
    {/* Background decorative elements - keeping distinct colors for visual appeal but could be themed */}
    <div className="hero-bg-decorators">
      <div className="hero-blob hero-blob-purple animate-blob" />
      <div className="hero-blob hero-blob-indigo animate-blob animation-delay-2000" />
      <div className="hero-blob hero-blob-pink animate-blob animation-delay-4000" />
    </div>

    <div className="hero-container">
      <div className="hero-grid">
        {/* Left Column - Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-content"
        >
          {/* Badge */}
          <div className="hero-badge">
            <Sparkles className="hero-badge-icon" />
            <span className="hero-badge-text">Solving India's 50% Fresher Unemployment</span>
          </div>

          {/* Main Heading */}
          <div className="hero-headline-wrapper">
            <h1 className="hero-title">
              Transform Your Career with AI-Powered Learning
            </h1>
            <p className="hero-description">
              End-to-end career transformation platform that adapts to your pace, connects you with mentors, and gets you real paid internships.
            </p>
          </div>

          {/* Stats */}
          <div className="hero-stats-grid">
            <div className="hero-stat-card">
              <div className="hero-stat-value">70%</div>
              <p className="hero-stat-label">Higher Retention</p>
            </div>
            <div className="hero-stat-card">
              <div className="hero-stat-value">₹299</div>
              <p className="hero-stat-label">Per Month</p>
            </div>
            <div className="hero-stat-card">
              <div className="hero-stat-value">100M+</div>
              <p className="hero-stat-label">Job Seekers</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hero-cta">
            <Button
              size="lg"
              className="hero-btn-primary"
              onClick={() => {
                const element = document.getElementById('learning');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Start Learning
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="hero-btn-outline">
              Watch Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="hero-trust">
            <div className="trust-item">
              <Users className="trust-icon" />
              <span className="trust-text">10,000+ Active Learners</span>
            </div>
            <div className="trust-item">
              <TrendingUp className="trust-icon" />
              <span className="trust-text">4.8/5 Rating</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hero-image-wrapper"
        >
          <div className="hero-image-card">
            <img
              src="https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzdHVkZW50cyUyMHRlY2hub2xvZ3klMjBsZWFybmluZ3xlbnwxfHx8fDE3NjcyODU5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Students learning with technology"
              className="hero-main-image"
            />
            {/* Floating cards */}
            <div className="hero-float-card animate-float">
              <div className="hero-float-content">
                <div className="hero-float-dot" />
                <span className="hero-float-text">Live Mentorship</span>
              </div>
            </div>
            <div className="hero-float-card-bottom animate-float animation-delay-2000">
              <div className="hero-float-content">
                <Sparkles className="hero-float-icon" />
                <span className="hero-float-text">AI Learning Path</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>;
}
