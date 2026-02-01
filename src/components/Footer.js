import { Zap, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

export function Footer() {
  const footerSections = [
    {
      title: "Product",
      links: ["Features", "Learning Paths", "Mentorship", "Internships", "Pricing"]
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "Blog", "Press Kit", "Contact"]
    },
    {
      title: "Resources",
      links: ["Help Center", "Community", "Tutorials", "API Docs", "Status"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Refund Policy"]
    }
  ];
  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" }
  ];
  return <footer className="footer">
    <div className="footer-container">
      {
        /* Main Footer Content */
      }
      <div className="footer-grid">
        {
          /* Brand Column */
        }
        <div className="footer-brand-col">
          <div className="footer-logo-container">
            <div className="footer-logo-icon-wrapper">
              <Zap className="footer-logo-icon" fill="currentColor" />
            </div>
            <span className="footer-logo-text">
              SkillFlow AI
            </span>
          </div>
          <p className="footer-description">
            Transforming careers through AI-powered learning, mentorship, and real opportunities.
          </p>
          <div className="footer-social-links">
            {socialLinks.map((social, index) => <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="social-link"
            >
              <social.icon className="social-icon" />
            </a>)}
          </div>
        </div>

        {
          /* Links Columns */
        }
        {footerSections.map((section, index) => <div key={index}>
          <h4 className="footer-section-title">{section.title}</h4>
          <ul className="footer-links-list">
            {section.links.map((link, linkIndex) => <li key={linkIndex}>
              <a
                href="#"
                className="footer-link"
              >
                {link}
              </a>
            </li>)}
          </ul>
        </div>)}
      </div>

      {
        /* Bottom Bar */
      }
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p className="copyright">
            © 2025 SkillFlow AI. All rights reserved.
          </p>
          <div className="footer-meta">
            <span>Made with ❤️ in India</span>
            <span>🇮🇳 Available in 5 languages</span>
          </div>
        </div>
      </div>
    </div>
  </footer>;
}
