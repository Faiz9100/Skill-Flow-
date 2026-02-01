import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Brain, Code, Palette, Database, ArrowRight, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";


export function InterestQuiz() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [scores, setScores] = useState({ frontend: 0, backend: 0, ai: 0 });
    const [result, setResult] = useState(null);

    const questions = [
        {
            question: "What excites you the most?",
            options: [
                { text: "Building beautiful, interactive user interfaces", type: "frontend", icon: Palette },
                { text: "Designing efficient data structures and algorithms", type: "backend", icon: Database },
                { text: "Training models to think like humans", type: "ai", icon: Brain }
            ]
        },
        {
            question: "Which project sounds more fun?",
            options: [
                { text: "Cloning Instagram's UI", type: "frontend", icon: Palette },
                { text: "Building a secure payment gateway", type: "backend", icon: Code },
                { text: "Creating a Chatbot like ChatGPT", type: "ai", icon: Brain }
            ]
        },
        {
            question: "How do you like to solve problems?",
            options: [
                { text: "Visually - if it looks wrong, it is wrong", type: "frontend", icon: Palette },
                { text: "Logically - optimizing for speed and security", type: "backend", icon: Database },
                { text: "Experimentally - tweaking parameters to see what works", type: "ai", icon: Brain }
            ]
        }
    ];

    const handleAnswer = (type) => {
        const newScores = { ...scores, [type]: scores[type] + 1 };
        setScores(newScores);

        if (step < questions.length - 1) {
            setStep(step + 1);
        } else {
            // Determine winner
            const winner = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
            setResult(winner);
        }
    };

    const getRecommendation = () => {
        switch (result) {
            case "frontend":
                return {
                    title: "UI/UX Designer",
                    course: "UI/UX Design",
                    desc: "Create beautiful user experiences"
                };
            case "backend":
                return {
                    title: "Full Stack Developer",
                    course: "Full Stack Development",
                    desc: "Master frontend and backend technologies"
                };
            case "ai":
                return {
                    title: "AI/ML Engineer",
                    course: "AI/ML Engineering",
                    desc: "Build intelligent systems and models"
                };
            default:
                // Fallback or tie-breaker
                return { 
                    title: "Data Analyst", 
                    course: "Data Analytics", 
                    desc: "Turn data into actionable insights" 
                };
        }
    };

    if (result) {
        const rec = getRecommendation();
        return (
            <div className="result-container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="result-content"
                >
                    <div className="result-icon-wrapper">
                        <CheckCircle className="result-check-icon" />
                    </div>
                    <h2 className="result-title">Your Path: {rec.title}</h2>
                    <p className="result-desc">{rec.desc}</p>

                    <Card className="result-card">
                        <h3 className="result-card-title">Recommended Course</h3>
                        <div className="result-course-name">{rec.course}</div>
                        <Button
                            size="lg"
                            className="start-learning-btn"
                            onClick={() => navigate("/learning", { state: { course: { title: rec.course } } })}
                        >
                            Start Learning Now <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Card>

                    <Button variant="ghost" onClick={() => { setStep(0); setScores({ frontend: 0, backend: 0, ai: 0 }); setResult(null); }} className="retake-quiz-btn">
                        Retake Quiz
                    </Button>
                </motion.div>
            </div>
        );
    }

    const currentQ = questions[step];

    return (
        <div className="quiz-section">
            <div className="quiz-header">
                <Badge className="quiz-badge">
                    Find Your Calling
                </Badge>
                <h2 className="quiz-title">Discover Your Ideal Career Path</h2>
                <p className="quiz-desc">Answer 3 simple questions to get a personalized recommendation.</p>
            </div>

            <div className="quiz-options-grid">
                {currentQ.options.map((opt, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="h-full"
                    >
                        <Card
                            className="quiz-option-card"
                            onClick={() => handleAnswer(opt.type)}
                        >
                            <div className="option-content">
                                <div className="option-icon-wrapper">
                                    <opt.icon className="option-icon" />
                                </div>
                                <h3 className="option-text">{opt.text}</h3>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="quiz-progress-dots">
                {questions.map((_, i) => (
                    <div key={i} className={`progress-dot ${i === step ? "active" : i < step ? "completed" : "inactive"}`} />
                ))}
            </div>
        </div>
    );
}

function Badge({ children, className }) {
    return <span className={className}>{children}</span>;
}
