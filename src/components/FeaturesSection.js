import { Brain, TrendingUp, Users, Briefcase, Gamepad2, MessageCircle, CheckCircle, Zap, Globe, Award } from "lucide-react";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: "Neural Learning Paths",
      description: "AI adapts to your pace & learning style",
      stat: "70% higher retention",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: TrendingUp,
      title: "Career Trajectory Engine",
      description: "See your 5-7 year path with salary growth",
      stat: "Real-time job data",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Users,
      title: "Peer Mentorship",
      description: "Auto-matched mentors 12-18 months ahead",
      stat: "1000+ mentors",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Briefcase,
      title: "Paid Internships",
      description: "Build real projects, earn \u20B95K-25K",
      stat: "Real experience",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Gamepad2,
      title: "Gamification",
      description: "Engaging learning experience",
      stat: "80% weekly active",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: MessageCircle,
      title: "AI Chatbot",
      description: "24/7 guidance + trending skills",
      stat: "Always available",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      icon: CheckCircle,
      title: "Employer Credentials",
      description: "Real job matches, not just certificates",
      stat: "Verified employers",
      gradient: "from-teal-500 to-green-500"
    },
    {
      icon: Zap,
      title: "Instant Feedback",
      description: "Real-time progress tracking",
      stat: "Live updates",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Available in 5 Indian languages",
      stat: "India-focused",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      icon: Award,
      title: "Skill Verification",
      description: "Industry-recognized certifications",
      stat: "Credible proof",
      gradient: "from-cyan-500 to-teal-500"
    }
  ];
  return <section id="features" className="features-section">
    <div className="features-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="features-header"
      >
        <Badge className="features-badge">
          10 Unique Features
        </Badge>
        <h2 className="features-title">
          No Competitor Has All These
        </h2>
        <p className="features-description">
          A comprehensive platform that combines cutting-edge AI, real mentorship, and actual job opportunities.
        </p>
      </motion.div>

      <div className="features-grid">
        {features.map((feature, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.05 }}
        >
          <Card className="feature-card">
            <div className="feature-icon-wrapper">
              <feature.icon className="feature-icon" />
            </div>
            <h3 className="feature-card-title">{feature.title}</h3>
            <p className="feature-card-desc">{feature.description}</p>
            <Badge variant="secondary" className="feature-stat-badge">
              {feature.stat}
            </Badge>
          </Card>
        </motion.div>)}
      </div>
    </div>
  </section>;
}
