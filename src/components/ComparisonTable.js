import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Check, X } from "lucide-react";

export function ComparisonTable() {
  const features = [
    { name: "Neural + Adaptive Learning", skillflow: "double", competitor: "single" },
    { name: "Real-time Job Matching", skillflow: "double", competitor: "none" },
    { name: "Peer-matched Mentorship", skillflow: "double", competitor: "none" },
    { name: "Paid Real Internships", skillflow: "double", competitor: "none" },
    { name: "Gamification & Engagement", skillflow: "double", competitor: "single" },
    { name: "AI Chatbot + Market Data", skillflow: "double", competitor: "single" },
    { name: "Career Trajectory Visualization", skillflow: "double", competitor: "none" },
    { name: "Employer Credentials", skillflow: "double", competitor: "single" }
  ];
  return <section className="comparison-section">
    <div className="comparison-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="comparison-header-section"
      >
        <Badge className="comparison-badge">
          Why SkillFlow AI?
        </Badge>
        <h2 className="comparison-title">
          Unmatched Features & Value
        </h2>
        <p className="comparison-description">
          See how SkillFlow AI compares to traditional learning platforms. We offer more features at a fraction of the cost.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="comparison-card">
          {
            /* Header */
          }
          <div className="comparison-table-header">
            <div className="header-col-features">Features</div>
            <div className="header-col-center">
              <div className="skillflow-pill">
                <span className="font-bold">SkillFlow AI</span>
                <Badge className="best-value-badge">Best Value</Badge>
              </div>
            </div>
            <div className="header-col-competitors">
              Competitors
            </div>
          </div>

          {
            /* Features */
          }
          <div className="comparison-rows">
            {features.map((feature, index) => <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="comparison-row"
            >
              <div className="row-feature-name">{feature.name}</div>
              <div className="row-cell-center">
                {feature.skillflow === "double" ? <div className="icon-double">
                  <Check className="check-icon-green" />
                  <Check className="check-icon-green" />
                </div> : feature.skillflow === "single" ? <Check className="check-icon-green" /> : <X className="cross-icon-red" />}
              </div>
              <div className="row-cell-center">
                {feature.competitor === "double" ? <div className="icon-double">
                  <Check className="check-icon-muted" />
                  <Check className="check-icon-muted" />
                </div> : feature.competitor === "single" ? <Check className="check-icon-muted" /> : <X className="cross-icon-red" />}
              </div>
            </motion.div>)}

            {
              /* Pricing Row */
            }
            <div className="pricing-row">
              <div className="pricing-label">Monthly Cost</div>
              <div className="pricing-skillflow">
                <div className="price-text-primary">₹299/month</div>
                <div className="subtext-muted">Best price in market</div>
              </div>
              <div className="pricing-competitor">
                <div className="price-text-muted">₹500-5000+/month</div>
                <div className="subtext-muted">2-17x more expensive</div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {
        /* Value Props */
      }
      <div className="value-props-grid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card className="value-card">
            <div className="value-highlight">10x</div>
            <p className="value-desc">More features than competitors</p>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Card className="value-card">
            <div className="value-highlight">5x</div>
            <p className="value-desc">More affordable pricing</p>
          </Card>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="value-card">
            <div className="value-highlight">100%</div>
            <p className="value-desc">India-focused solution</p>
          </Card>
        </motion.div>
      </div>
    </div>
  </section>;
}
