import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { ArrowLeft, TrendingUp, Target, BookOpen, Briefcase, Award, Star, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";


export function CareerTrajectoryPage() {
    const navigate = useNavigate();

    const currentLevel = 8;
    const targetLevel = 12;
    const currentRole = "Junior Full Stack Developer";
    const targetRole = "Senior Full Stack Engineer";

    const skillGaps = [
        { skill: "System Design", status: "Pending", priority: "High" },
        { skill: "GraphQL & Apollo", status: "In Progress", priority: "High" },
        { skill: "Docker & Kubernetes", status: "Pending", priority: "Medium" },
        { skill: "Advanced Security", status: "Pending", priority: "Medium" },
    ];

    const futureScope = [
        { title: "Senior Developer", salary: "₹18-25 LPA", time: "2 Years" },
        { title: "Tech Lead", salary: "₹30-45 LPA", time: "4 Years" },
        { title: "Engineering Manager", salary: "₹50+ LPA", time: "6+ Years" },
    ];

    return (
        <div className="career-page-container">
            {/* Header */}
            <header className="career-header">
                <div className="career-header-content">
                    <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Dashboard
                    </Button>
                </div>
            </header>

            <main className="career-main">
                <div className="career-intro">
                    <Badge className="career-badge">
                        Career Path: Full Stack Development
                    </Badge>
                    <h1 className="career-title">Your Career Trajectory</h1>
                    <p className="career-description">
                        You are currently at <span className="career-description-highlight">Level {currentLevel}</span>.
                        Reach Level {targetLevel} to unlock {targetRole} roles.
                    </p>
                </div>

                <div className="career-grid">
                    {/* Main Column */}
                    <div className="career-main-col">

                        {/* Visual Progress */}
                        <Card className="career-card">
                            <div className="progress-header">
                                <div className="progress-info">
                                    <div className="progress-icon-wrapper">
                                        <Target className="progress-icon" />
                                    </div>
                                    <div className="progress-role">{currentRole}</div>
                                    <div className="progress-level">Current (Level {currentLevel})</div>
                                </div>
                                <div className="progress-bar-container">
                                    <div className="progress-bar-bg">
                                        <div className="progress-bar-fill"></div>
                                        {/* Milestones dots could go here */}
                                    </div>
                                </div>
                                <div className="progress-info target-opacity">
                                    <div className="progress-goal-wrapper">
                                        <Award className="progress-goal-icon" />
                                    </div>
                                    <div className="progress-role">{targetRole}</div>
                                    <div className="progress-level">Goal (Level {targetLevel})</div>
                                </div>
                            </div>
                        </Card>

                        {/* Skills Gap Analysis */}
                        <Card className="skills-card">
                            <h2 className="skills-header">
                                <BookOpen className="skills-icon" />
                                Skills to Acquire
                            </h2>
                            <div className="skills-grid">
                                {skillGaps.map((item, idx) => (
                                    <div key={idx} className="skill-item">
                                        <div>
                                            <h3 className="skill-name">{item.skill}</h3>
                                            <div className="skill-meta">
                                                <Badge variant={item.priority === "High" ? "destructive" : "secondary"} className="skill-badge">
                                                    {item.priority} Priority
                                                </Badge>
                                                <span className="skill-status">{item.status}</span>
                                            </div>
                                        </div>
                                        <Button size="sm" variant="outline">Find Course</Button>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Future Scope */}
                        <Card className="future-scope-card">
                            <h2 className="skills-header">
                                <TrendingUp className="skills-icon scope-header-icon" />
                                Future Scope & Growth
                            </h2>
                            <div className="scope-grid">
                                {futureScope.map((scope, idx) => (
                                    <div key={idx} className="scope-item">
                                        <div className="scope-time">{scope.time}</div>
                                        <div className="scope-title">{scope.title}</div>
                                        <div className="scope-salary">{scope.salary}</div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="career-sidebar">
                        <Card className="mentorship-promo-card">
                            <Star className="promo-star" />
                            <h3 className="promo-title">Fast Track Your Growth</h3>
                            <p className="promo-text">
                                Get personalized mentorship to clear your blockers and reach your goal 2x faster.
                            </p>
                            <Button className="promo-btn">
                                Book Mentor Session
                            </Button>
                        </Card>

                        <Card className="actions-card">
                            <h3 className="actions-title">Recommended Actions</h3>
                            <ul className="actions-list">
                                <li className="action-item">
                                    <CheckCircle className="action-icon" />
                                    <span className="action-text">Complete "Advanced React" module</span>
                                </li>
                                <li className="action-item">
                                    <CheckCircle className="action-icon" />
                                    <span className="action-text">Build a System Design project</span>
                                </li>
                                <li className="action-item">
                                    <CheckCircle className="action-icon" />
                                    <span className="action-text">Apply for 1 Senior Intern Role</span>
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    );
}
