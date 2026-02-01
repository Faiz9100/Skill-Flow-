import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Users, TrendingUp, IndianRupee, Target } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "100M+",
      label: "Job Seekers in India",
      gradient: "gradient-blue-cyan"
    },
    {
      icon: IndianRupee,
      value: "\u20B9600B+",
      label: "Total Addressable Market",
      gradient: "gradient-green-emerald"
    },
    {
      icon: Target,
      value: "20M",
      label: "Serviceable Market",
      gradient: "gradient-purple-pink"
    },
    {
      icon: TrendingUp,
      value: "50%",
      label: "Willing to Upskill",
      gradient: "gradient-orange-red"
    }
  ];
  return <section className="stats-section">
      <div className="stats-container">
        {
    /* Market Opportunity */
  }
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.6 }}
    className="market-header"
  >
          <h2 className="market-title">
            Massive Market Opportunity
          </h2>
          <p className="market-desc">
            India's upskilling market represents one of the largest untapped opportunities in EdTech globally.
          </p>
        </motion.div>

        <div className="stats-grid-market">
          {stats.map((stat, index) => <motion.div
    key={index}
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: false }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
  >
              <Card className="stat-market-card">
                <div className={`stat-icon-wrapper ${stat.gradient}`}>
                  <stat.icon className="stat-icon-white" />
                </div>
                <div className="stat-market-value">{stat.value}</div>
                <p className="stat-market-label">{stat.label}</p>
              </Card>
            </motion.div>)}
        </div>

        {
    /* Revenue Projection */
  }
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.6 }}
  >
          <Card className="revenue-card">
            <div className="revenue-header" style={{ textAlign: "center" }}>
              <h3 className="revenue-title">Year 1 Revenue Projection</h3>
              <div className="revenue-amount">₹11.65 Crores</div>
              <p className="revenue-desc">Conservative estimate with clear path to profitability</p>
            </div>

            <div className="revenue-grid">
              <div className="revenue-item">
                <div className="revenue-item-label">Premium Subscriptions</div>
                <div className="revenue-item-amount">₹12 Cr</div>
                <p className="revenue-item-desc">40K users × ₹299/mo</p>
              </div>
              <div className="revenue-item">
                <div className="revenue-item-label">Free + Advertising</div>
                <div className="revenue-item-amount">₹80 L</div>
                <p className="revenue-item-desc">160K users with ads</p>
              </div>
              <div className="revenue-item">
                <div className="revenue-item-label">Internship Commission</div>
                <div className="revenue-item-amount">₹30 L</div>
                <p className="revenue-item-desc">20% commission model</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>;
}
