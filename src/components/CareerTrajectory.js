import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingUp, Target, Briefcase } from "lucide-react";

export function CareerTrajectory() {
  const trajectoryData = [
    { year: "Year 1", salary: 4.5, skills: 45 },
    { year: "Year 2", salary: 6.2, skills: 62 },
    { year: "Year 3", salary: 8.5, skills: 75 },
    { year: "Year 4", salary: 11, skills: 83 },
    { year: "Year 5", salary: 14.5, skills: 90 },
    { year: "Year 6", salary: 18, skills: 94 },
    { year: "Year 7", salary: 22, skills: 97 }
  ];
  const milestones = [
    {
      year: "Year 1",
      title: "Junior Developer",
      salary: "\u20B94-6 LPA",
      description: "Master fundamentals & build projects",
      icon: Target
    },
    {
      year: "Year 3",
      title: "Mid-Level Engineer",
      salary: "\u20B98-12 LPA",
      description: "Lead features & mentor juniors",
      icon: TrendingUp
    },
    {
      year: "Year 5-7",
      title: "Senior Engineer / Lead",
      salary: "\u20B915-25 LPA",
      description: "Architect systems & drive strategy",
      icon: Briefcase
    }
  ];
  return <section className="career-section">
    <div className="career-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="career-header-section"
      >
        <Badge className="career-badge">
          Career Trajectory Engine
        </Badge>
        <h2 className="career-title">
          Visualize Your Future
        </h2>
        <p className="career-description">
          See your personalized 5-7 year career path with real-time salary projections based on market data.
        </p>
      </motion.div>

      {
        /* Chart */
      }
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Projected Salary Growth</h3>
            <p className="chart-subtitle">Based on Full Stack Development path</p>
          </div>
          <div className="chart-container-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trajectoryData}>
                <defs>
                  <linearGradient id="salaryGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    color: "hsl(var(--foreground))"
                  }}
                  formatter={(value, name) => {
                    if (name === "salary") return [`\u20B9${value} LPA`, "Salary"];
                    if (name === "skills") return [`${value}%`, "Skill Level"];
                    return value;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="salary"
                  stroke="#6366f1"
                  strokeWidth={2}
                  fill="url(#salaryGradient)"
                />
                <Line
                  type="monotone"
                  dataKey="skills"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={{ fill: "#8b5cf6", r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend">
            <div className="legend-item">
              <div className="legend-dot-salary" />
              <span className="legend-text">Salary (LPA)</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot-skills" />
              <span className="legend-text">Skill Level (%)</span>
            </div>
          </div>
        </Card>
      </motion.div>

      {
        /* Milestones */
      }
      <div className="milestones-grid">
        {milestones.map((milestone, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
        >
          <Card className="milestone-card">
            <div className="milestone-icon-wrapper">
              <milestone.icon className="milestone-icon" />
            </div>
            <Badge variant="secondary" className="milestone-badge">
              {milestone.year}
            </Badge>
            <h3 className="milestone-title">{milestone.title}</h3>
            <div className="milestone-salary">{milestone.salary}</div>
            <p className="milestone-desc">{milestone.description}</p>
          </Card>
        </motion.div>)}
      </div>
    </div>
  </section>;
}
