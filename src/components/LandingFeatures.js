import React from "react";
import { Copy, Plus, Send, Zap, Shield, Globe } from "lucide-react";
import { Card } from "./ui/card";


export function LandingFeatures() {
  const features = [
    {
      title: "AI-Powered Learning",
      description: "Personalized curriculum that adapts to your pace and learning style.",
      icon: Zap,
      color: "text-yellow-500",
    },
    {
      title: "Industry Mentorship",
      description: "Connect with experts from top tech companies for guidance.",
      icon: Shield,
      color: "text-blue-500",
    },
    {
      title: "Global Community",
      description: "Join thousands of learners and collaborate on projects.",
      icon: Globe,
      color: "text-green-500",
    },
  ];

  return (
    <div id="features" className="landing-features-section">
      <div className="landing-features-container">
        <div className="landing-features-header">
          <h2 className="landing-features-title">
            Why Choose SkillFlow AI?
          </h2>
          <p className="landing-features-desc">
            Experience the future of education with our cutting-edge features.
          </p>
        </div>
        <div className="landing-features-grid">
          {features.map((feature, index) => (
            <Card key={index} className="landing-feature-card">
              <div className="landing-feature-icon-wrapper">
                <feature.icon className={`landing-feature-icon ${feature.color}`} />
              </div>
              <h3 className="landing-feature-card-title">{feature.title}</h3>
              <p className="landing-feature-card-desc">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
