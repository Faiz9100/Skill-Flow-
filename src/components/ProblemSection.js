import { AlertCircle, TrendingDown, BookOpen, IndianRupee } from "lucide-react";
import { motion } from "motion/react";

export function ProblemSection() {
  const problems = [
    {
      icon: AlertCircle,
      stat: "50%",
      title: "Unemployable Freshers",
      description: "Due to critical skill gaps in the market",
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: TrendingDown,
      stat: "70%",
      title: "Wrong Career Choices",
      description: "Without understanding skill requirements",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: IndianRupee,
      stat: "\u20B9100+ Cr",
      title: "Annual Loss",
      description: "Lost to skill-gap unemployment",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      icon: BookOpen,
      stat: "5-10%",
      title: "Course Completion",
      description: "Traditional platforms lack engagement",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    }
  ];
  return <section className="problem-section">
    <div className="problem-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="problem-header"
      >
        <span className="problem-tag">The Crisis</span>
        <h2 className="problem-title">
          India's Fresher Employment Crisis
        </h2>
        <p className="problem-desc">
          Traditional education systems are failing to prepare students for the real job market, creating a massive unemployment crisis.
        </p>
      </motion.div>

      <div className="problems-grid">
        {problems.map((problem, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className="problem-card-wrapper group"
        >
          <div className="problem-card">
            <div className={`problem-icon-wrapper ${problem.bgColor}`}>
              <problem.icon className={`problem-icon ${problem.color}`} />
            </div>
            <div className={`problem-stat ${problem.color}`}>
              {problem.stat}
            </div>
            <h3 className="problem-card-title">{problem.title}</h3>
            <p className="problem-card-desc">{problem.description}</p>
          </div>
        </motion.div>)}
      </div>

      {
        /* Additional Context */
      }
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="context-wrapper"
      >
        <p className="context-text">
          Traditional systems lack personalization and real-time job market alignment, leaving millions of talented individuals without clear pathways to success.
        </p>
      </motion.div>
    </div>
  </section>;
}
