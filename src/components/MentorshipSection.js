import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Star, MessageCircle, Video, Award, Users } from "lucide-react";

export function MentorshipSection() {
  const mentors = [
    {
      name: "Priya Sharma",
      role: "Senior Full Stack Developer",
      company: "Google",
      experience: "5 years",
      mentees: 24,
      rating: 4.9,
      skills: ["React", "Node.js", "System Design"],
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
    },
    {
      name: "Rahul Verma",
      role: "ML Engineer",
      company: "Microsoft",
      experience: "6 years",
      mentees: 18,
      rating: 4.8,
      skills: ["Python", "TensorFlow", "AI"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      name: "Anjali Patel",
      role: "Product Designer",
      company: "Flipkart",
      experience: "4 years",
      mentees: 31,
      rating: 5,
      skills: ["UI/UX", "Figma", "Design Systems"],
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
    }
  ];
  const stats = [
    { label: "Active Mentors", value: "1000+", icon: Users },
    { label: "1-on-1 Sessions", value: "5000+", icon: Video },
    { label: "Avg. Response", value: "< 2 hrs", icon: MessageCircle },
    { label: "Success Rate", value: "94%", icon: Award }
  ];
  return <section id="mentorship" className="mentorship-section">
    <div className="mentorship-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="mentorship-header-section"
      >
        <Badge className="mentorship-badge">
          Peer Mentorship
        </Badge>
        <h2 className="mentorship-title">
          Learn From Those Who've Been There
        </h2>
        <p className="mentorship-description">
          Get matched with mentors who are 12-18 months ahead in your chosen career path. Real guidance from real professionals.
        </p>
      </motion.div>

      {
        /* Stats */
      }
      <div className="stats-grid">
        {stats.map((stat, index) => <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <Card className="stat-card">
            <stat.icon className="stat-icon" />
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </Card>
        </motion.div>)}
      </div>

      {
        /* Mentor Cards */
      }
      <div className="mentors-grid">
        {mentors.map((mentor, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card className="mentor-card">
            <div className="mentor-header">
              <Avatar className="mentor-avatar">
                <AvatarImage src={mentor.image} alt={mentor.name} />
                <AvatarFallback>{mentor.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
              </Avatar>
              <div className="mentor-info">
                <h3 className="mentor-name">{mentor.name}</h3>
                <p className="mentor-role">{mentor.role}</p>
                <Badge variant="secondary" className="company-badge">
                  {mentor.company}
                </Badge>
              </div>
            </div>

            <div className="mentor-stats">
              <div className="mentor-stat-row">
                <span className="text-muted-foreground">Experience</span>
                <span className="text-foreground">{mentor.experience}</span>
              </div>
              <div className="mentor-stat-row">
                <span className="text-muted-foreground">Mentees</span>
                <span className="text-foreground">{mentor.mentees} active</span>
              </div>
              <div className="mentor-stat-row">
                <span className="text-muted-foreground">Rating</span>
                <div className="flex items-center gap-1">
                  <Star className="star-icon" />
                  <span className="text-foreground">{mentor.rating}</span>
                </div>
              </div>
            </div>

            <div className="mentor-skills">
              <div className="skills-label">Expertise</div>
              <div className="skill-tags">
                {mentor.skills.map((skill, idx) => <Badge key={idx} variant="outline" className="text-xs">
                  {skill}
                </Badge>)}
              </div>
            </div>

            <Button variant="outline" className="connect-btn">
              Connect
            </Button>
          </Card>
        </motion.div>)}
      </div>

      {
        /* How It Works */
      }
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card className="how-it-works-card">
          <h3 className="how-it-works-title">How Mentorship Works</h3>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">
                1
              </div>
              <h4 className="step-title">AI Matching</h4>
              <p className="step-desc">
                Our AI matches you with mentors based on your goals and learning style
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">
                2
              </div>
              <h4 className="step-title">Weekly Sessions</h4>
              <p className="step-desc">
                Schedule 1-on-1 video calls and get personalized guidance
              </p>
            </div>
            <div className="step-card">
              <div className="step-number">
                3
              </div>
              <h4 className="step-title">Track Progress</h4>
              <p className="step-desc">
                Monitor your growth and receive continuous feedback
              </p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  </section>;
}
