import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Star } from "lucide-react";
import { toast } from "sonner";


export function PricingSection() {
  const handlePlanSelect = (planName) => {
    toast.success(`You selected the ${planName} plan! Redirecting to payment...`);
  };

  const plans = [
    {
      name: "Free",
      price: "\u20B90",
      description: "Perfect for exploring",
      features: [
        "Access to basic courses",
        "Community forums",
        "Limited AI chatbot queries",
        "Career path overview",
        "Weekly newsletter"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Premium",
      price: "\u20B9299",
      period: "/month",
      description: "Best for serious learners",
      features: [
        "Full access to all courses",
        "Neural adaptive learning",
        "Unlimited AI chatbot",
        "Peer mentorship matching",
        "Career trajectory engine",
        "Internship opportunities",
        "Live project workshops",
        "Priority support",
        "Certification"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For organizations",
      features: [
        "Everything in Premium",
        "Custom learning paths",
        "Dedicated success manager",
        "Team analytics dashboard",
        "Bulk licensing discounts",
        "API access",
        "White-label options",
        "SLA guarantees"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ];
  return <section id="pricing" className="pricing-section">
    <div className="pricing-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="pricing-header"
      >
        <Badge className="pricing-badge">
          Simple Pricing
        </Badge>
        <h2 className="pricing-title">
          Choose Your Plan
        </h2>
        <p className="pricing-description">
          Transparent pricing with no hidden fees. Start free and upgrade anytime.
        </p>
      </motion.div>

      <div className="plans-grid">
        {plans.map((plan, index) => <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          className={plan.popular ? "plan-wrapper popular" : "plan-wrapper"}
        >
          <Card
            className={`pricing-card ${plan.popular ? "popular" : ""}`}
            // Removed inline conditional styling for border/bg, handled by .popular class
          >
            {plan.popular && <div className="popular-badge-wrapper">
              <Badge className="popular-badge">
                <Star className="popular-star" />
                Most Popular
              </Badge>
            </div>}

            <div className="plan-details">
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price-wrapper">
                <span className="plan-price">{plan.price}</span>
                {plan.period && <span className="plan-period">{plan.period}</span>}
              </div>
              <p className="plan-desc">{plan.description}</p>
            </div>

            <ul className="features-list">
              {plan.features.map((feature, idx) => <li key={idx} className="feature-item">
                <Check className="check-icon" />
                <span className="feature-text">{feature}</span>
              </li>)}
            </ul>

            <Button
              className={`plan-btn ${plan.popular ? "primary" : "outline"}`}
              variant={plan.popular ? "default" : "outline"}
              onClick={() => handlePlanSelect(plan.name)}
            >
              {plan.cta}
            </Button>
          </Card>
        </motion.div>)}
      </div>

      {
        /* FAQ or Additional Info */
      }
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Card className="guarantee-card">
          <div className="guarantee-content">
            <h3 className="guarantee-title">14-Day Money Back Guarantee</h3>
            <p className="guarantee-desc">
              Try Premium risk-free. If you're not satisfied within the first 14 days, we'll give you a full refund—no questions asked.
            </p>
            <div className="guarantee-features">
              <div className="guarantee-check">
                <Check className="green-check" />
                <span>Cancel anytime</span>
              </div>
              <div className="guarantee-check">
                <Check className="green-check" />
                <span>No hidden fees</span>
              </div>
              <div className="guarantee-check">
                <Check className="green-check" />
                <span>Secure payments</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  </section>;
}
