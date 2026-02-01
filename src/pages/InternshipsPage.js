import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";


export function InternshipsPage() {
    const internships = [
        {
            id: 1,
            role: "AI/ML Intern",
            company: "TechCorp AI",
            location: "Remote",
            duration: "6 Months",
            stipend: "₹25,000/mo",
            type: "Full-time",
            tags: ["Python", "TensorFlow", "React"]
        },
        {
            id: 2,
            role: "Frontend Developer",
            company: "WebSolutions",
            location: "Bangalore",
            duration: "3 Months",
            stipend: "₹15,000/mo",
            type: "Remote",
            tags: ["React", "Tailwind", "JavaScript"]
        },
        {
            id: 3,
            role: "Data Analyst",
            company: "Insight Data",
            location: "Mumbai",
            duration: "6 Months",
            stipend: "₹20,000/mo",
            type: "Hybrid",
            tags: ["SQL", "Python", "Tableau"]
        },
        {
            id: 4,
            role: "Product Design Intern",
            company: "Creative Studio",
            location: "Delhi",
            duration: "3 Months",
            stipend: "₹18,000/mo",
            type: "On-site",
            tags: ["Figma", "UI/UX", "Prototyping"]
        },
        {
            id: 5,
            role: "Backend Engineer",
            company: "ServerSide Systems",
            location: "Remote",
            duration: "6 Months",
            stipend: "₹30,000/mo",
            type: "Full-time",
            tags: ["Node.js", "MongoDB", "Express"]
        },
        {
            id: 6,
            role: "Digital Marketing Intern",
            company: "Growth Hacking Co.",
            location: "Pune",
            duration: "3 Months",
            stipend: "₹12,000/mo",
            type: "Remote",
            tags: ["SEO", "Content", "Analytics"]
        }
    ];

    return (
        <div className="internships-page-container">
            <div className="internships-content">
                <div className="internships-header">
                    <Badge className="internships-badge">
                        Career Opportunities
                    </Badge>
                    <h1 className="internships-title">
                        Available Internships
                    </h1>
                    <p className="internships-description">
                        Kickstart your career with top companies. Apply to hand-picked internships tailored for your skills.
                    </p>
                </div>

                <div className="internships-grid">
                    {internships.map((job) => (
                        <Card key={job.id} className="internship-card group">
                            <div className="card-header-flex">
                                <div>
                                    <h3 className="internship-role">
                                        {job.role}
                                    </h3>
                                    <p className="internship-company">{job.company}</p>
                                </div>
                                <Badge variant="secondary" className="internship-type-badge">
                                    {job.type}
                                </Badge>
                            </div>

                            <div className="card-details">
                                <div className="detail-item">
                                    <MapPin className="detail-icon" />
                                    {job.location}
                                </div>
                                <div className="detail-item">
                                    <Clock className="detail-icon" />
                                    {job.duration} • {job.stipend}
                                </div>
                            </div>

                            <div className="tags-container">
                                {job.tags.map((tag) => (
                                    <span key={tag} className="tag-span">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <Button className="apply-button">
                                Apply Now <ArrowRight className="button-icon" />
                            </Button>
                        </Card>
                    ))}
                </div>

                <div className="back-button-container">
                    <Button variant="outline" onClick={() => window.history.back()}>
                        Go Back
                    </Button>
                </div>
            </div>
        </div>
    );
}
