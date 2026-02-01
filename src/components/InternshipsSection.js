import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Building2, MapPin, Clock, IndianRupee, Calendar, TrendingUp } from "lucide-react";

export function InternshipsSection() {
  const internships = [
    {
      company: "Tech Solutions Pvt Ltd",
      role: "Frontend Developer Intern",
      location: "Bangalore (Remote)",
      duration: "3 months",
      stipend: "\u20B915,000/month",
      type: "Part-time",
      skills: ["React", "TypeScript", "Tailwind CSS"],
      positions: 5,
      logo: "\u{1F680}"
    },
    {
      company: "DataMinds Analytics",
      role: "Data Science Intern",
      location: "Mumbai (Hybrid)",
      duration: "6 months",
      stipend: "\u20B920,000/month",
      type: "Full-time",
      skills: ["Python", "SQL", "Tableau"],
      positions: 3,
      logo: "\u{1F4CA}"
    },
    {
      company: "Creative Studios",
      role: "UI/UX Design Intern",
      location: "Pune (Remote)",
      duration: "4 months",
      stipend: "\u20B912,000/month",
      type: "Part-time",
      skills: ["Figma", "Adobe XD", "Prototyping"],
      positions: 4,
      logo: "\u{1F3A8}"
    },
    {
      company: "AI Innovations Lab",
      role: "ML Engineering Intern",
      location: "Hyderabad (Onsite)",
      duration: "6 months",
      stipend: "\u20B925,000/month",
      type: "Full-time",
      skills: ["Python", "TensorFlow", "NLP"],
      positions: 2,
      logo: "\u{1F916}"
    }
  ];
  const benefits = [
    {
      icon: IndianRupee,
      title: "Earn While Learning",
      description: "\u20B95K-25K monthly stipend"
    },
    {
      icon: Building2,
      title: "Real Companies",
      description: "Work on actual projects"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "PPO conversion rate: 60%"
    },
    {
      icon: Calendar,
      title: "Flexible Duration",
      description: "3-6 months options"
    }
  ];
  return <section id="internships" className="internships-section">
    <div className="internships-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="internships-header"
      >
        <Badge className="internships-badge">
          Paid Internships
        </Badge>
        <h2 className="internships-title">
          Real Projects, Real Income
        </h2>
        <p className="internships-description">
          Build your portfolio with paid internships at verified companies. Earn ₹5K-25K while gaining industry experience.
        </p>
      </motion.div>

      {
        /* Benefits */
      }
      <div className="benefits-grid">
        {benefits.map((benefit, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Card className="benefit-card">
            <div className="benefit-icon-wrapper">
              <benefit.icon className="benefit-icon" />
            </div>
            <h4 className="benefit-title">{benefit.title}</h4>
            <p className="benefit-desc">{benefit.description}</p>
          </Card>
        </motion.div>)}
      </div>

      {
        /* Internship Listings */
      }
      <div className="listings-grid">
        {internships.map((internship, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card className="internship-card">
            <div className="internship-header">
              <div className="internship-logo-wrapper">
                {internship.logo}
              </div>
              <div className="internship-info">
                <h3 className="internship-role">{internship.role}</h3>
                <p className="internship-company">{internship.company}</p>
              </div>
              <Badge variant="secondary">{internship.type}</Badge>
            </div>

            <div className="internship-details">
              <div className="internship-detail-item">
                <MapPin className="internship-detail-icon" />
                <span>{internship.location}</span>
              </div>
              <div className="internship-detail-item">
                <Clock className="w-4 h-4" />
                <span>{internship.duration}</span>
              </div>
              <div className="internship-detail-item">
                <IndianRupee className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span className="stipend-text">{internship.stipend}</span>
              </div>
            </div>

            <div className="internship-skills">
              <div className="skills-label">Required Skills</div>
              <div className="skill-tags">
                {internship.skills.map((skill, idx) => <Badge key={idx} variant="outline" className="skill-tag">
                  {skill}
                </Badge>)}
              </div>
            </div>

            <div className="internship-actions">
              <span className="positions-text">
                {internship.positions} positions available
              </span>
              <Button size="sm">Apply Now</Button>
            </div>
          </Card>
        </motion.div>)}
      </div>

      {
        /* CTA */
      }
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="internship-cta-wrapper"
      >
        <Card className="internship-cta-card">
          <h3 className="internship-cta-title">
            Ready to Start Your Internship Journey?
          </h3>
          <p className="internship-cta-desc">
            Join thousands of students who have landed paid internships through SkillFlow AI. Build your portfolio and earn while you learn.
          </p>
          <Button className="browse-btn">
            Browse All Internships
          </Button>
        </Card>
      </motion.div>
    </div>
  </section>;
}
