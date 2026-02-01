import { useState, useEffect } from "react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, BookOpen, PlayCircle, FileText, CheckCircle, RefreshCcw, MessageSquare, AlertCircle, Trophy } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { generateLessonContent } from "../services/grok";
import { AiChatbot } from "../components/AiChatbot";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from "../components/ui/label";
import { toast } from "sonner";


export function LearningPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const course = location.state?.course || { title: "Advanced React Patterns" };

    const [content, setContent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeModuleIndex, setActiveModuleIndex] = useState(0); // Default to "Introduction"

    // Quiz State
    const [isQuizOpen, setIsQuizOpen] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState("");
    const [score, setScore] = useState(0);
    const [quizCompleted, setQuizCompleted] = useState(false);
    const [quizPassed, setQuizPassed] = useState(false);

    const [modules, setModules] = useState([
        { title: "Introduction", completed: false },
        { title: "Core Concepts", completed: false },
        { title: "Advanced Topics", completed: false },
        { title: "Practical Application", completed: false },
        { title: "Final Assessment", completed: false }
    ]);

    const quizQuestions = [
        {
            question: "What is the primary purpose of React's useEffect hook?",
            options: [
                "To handle routing in React applications",
                "To perform side effects in function components",
                "To manage global state",
                "To optimize rendering performance"
            ],
            correct: "To perform side effects in function components"
        },
        {
            question: "Which of the following is NOT a built-in React hook?",
            options: [
                "useState",
                "useReducer",
                "useComputed",
                "useContext"
            ],
            correct: "useComputed"
        },
        {
            question: "What does the 'key' prop do in React lists?",
            options: [
                "Styles the list item",
                "Helps React identify which items have changed",
                "Sets the unique ID for the DOM element",
                "Determines the order of elements"
            ],
            correct: "Helps React identify which items have changed"
        },
        {
            question: "What is the virtual DOM?",
            options: [
                "A direct copy of the browser's DOM",
                "A lightweight copy of the real DOM kept in memory",
                "A specialized browser API",
                "A third-party library for DOM manipulation"
            ],
            correct: "A lightweight copy of the real DOM kept in memory"
        },
        {
            question: "How do you pass data from a parent to a child component?",
            options: [
                "Using State",
                "Using Props",
                "Using Redux",
                "Using LocalStorage"
            ],
            correct: "Using Props"
        }
    ];

    const handleAnswerSelect = (value) => {
        setSelectedAnswer(value);
    };

    const handleNextQuestion = () => {
        if (selectedAnswer === quizQuestions[currentQuestionIndex].correct) {
            setScore(score + 1);
        }

        if (currentQuestionIndex < quizQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelectedAnswer("");
        } else {
            // Finish Quiz
            finishQuiz();
        }
    };

    const finishQuiz = () => {
        const finalScore = score + (selectedAnswer === quizQuestions[currentQuestionIndex].correct ? 1 : 0);
        setScore(finalScore);
        setQuizCompleted(true);
        
        const passed = finalScore >= 4; // Pass if 4 or 5 correct (80%)
        setQuizPassed(passed);

        if (passed) {
            toast.success("Congratulations! You passed the assessment!");
            // Mark assessment as complete
            const newModules = [...modules];
            newModules[newModules.length - 1].completed = true;
            setModules(newModules);
            // Could save course completion status here
        } else {
            toast.error("You didn't pass. Please review the material and try again.");
        }
    };

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswer("");
        setScore(0);
        setQuizCompleted(false);
        setQuizPassed(false);
        setIsQuizOpen(true); // Keep open to retry
    };

    const handleModuleClick = (index) => {
        // Validation: Can only click if previous module is completed or it's the first one
        // Also allow clicking if we are jumping back to a completed module
        const isPreviousCompleted = index === 0 || modules[index - 1].completed;
        const isCompleted = modules[index].completed;

        if (!isPreviousCompleted && !isCompleted && index !== activeModuleIndex) {
            toast.error("Please complete the previous lesson first.");
            return;
        }

        if (modules[index].title === "Final Assessment") {
            // Assessment is locked if previous modules aren't done
            if (!modules[index-1].completed) {
                toast.error("Please complete all lessons before the final assessment.");
                return;
            }
            setIsQuizOpen(true);
            return;
        }

        setActiveModuleIndex(index);
        setLoading(true);
        generateLessonContent(modules[index].title).then(data => {
            setContent(data);
            setLoading(false);
        });
    };

    const handleContinue = () => {
        // Mark current as completed
        const newModules = [...modules];
        newModules[activeModuleIndex].completed = true;
        setModules(newModules);
        
        // Move to next if available
        if (activeModuleIndex < modules.length - 1) {
             // If next is assessment, open the quiz immediately
             if (modules[activeModuleIndex + 1].title === "Final Assessment") {
                 toast.success("All lessons completed! Starting Final Assessment...");
                 setIsQuizOpen(true);
             } else {
                 setActiveModuleIndex(activeModuleIndex + 1);
                 // Fetch next content
                 setLoading(true);
                 generateLessonContent(modules[activeModuleIndex + 1].title).then(data => {
                    setContent(data);
                    setLoading(false);
                 });
             }
        }
    };

    useEffect(() => {
        const fetchContent = async () => {
            setLoading(true);
            const data = await generateLessonContent(course.title);
            setContent(data);
            setLoading(false);
        };
        fetchContent();
        // Save current course to localStorage for Dashboard sync
        localStorage.setItem("currentCourse", JSON.stringify(course));
    }, [course.title, course]);

    return (
        <div className="learning-page-container">
            <div className="learning-content">
                {/* Header */}
                <div className="learning-header-nav">
                    <Button variant="ghost" onClick={() => navigate("/dashboard")} className="gap-2">
                        <span className="back-btn-content">
                            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                        </span>
                    </Button>
                </div>

                <div className="learning-title-section">
                    <h1 className="learning-course-title">{course.title}</h1>
                    <p className="learning-subtitle">
                        Current Lesson: <span className="current-lesson-highlight">{modules[activeModuleIndex].title}</span>
                    </p>
                </div>

                {/* Video Player */}
                <div className="video-player-container">
                    <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${course.title.includes("React") ? "8pDqJVdNa44" : "Oe421EPjeBE"}`}
                        title={course.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="video-iframe"
                    ></iframe>
                </div>

                {/* Content Tabs / Info */}
                <div className="learning-grid">
                    <div className="learning-main-col">
                        <div className="content-header">
                            <h2 className="section-title">Lesson Content</h2>
                            <Button variant="ghost" size="sm" onClick={() => { setLoading(true); generateLessonContent(course.title).then(d => { setContent(d); setLoading(false); }) }}>
                                <RefreshCcw className={`refresh-icon ${loading ? 'animate-spin' : ''}`} />
                            </Button>
                        </div>

                        <Card className="content-card">
                            {loading ? (
                                <div className="loading-skeleton">
                                    <div className="skeleton-title"></div>
                                    <div className="skeleton-block"></div>
                                    <div className="skeleton-subtitle"></div>
                                    <div className="skeleton-text"></div>
                                </div>
                            ) : (
                                <>
                                    <h3 className="takeaways-title text-white">
                                        <FileText className="takeaways-icon" />
                                        Key Takeaways
                                    </h3>
                                    <ul className="takeaways-list">
                                        {content?.takeaways?.map((point, i) => (
                                            <li key={i} className="text-white" style={{ color: 'white' }}>{point}</li>
                                        )) || <li className="text-white">Unable to generate takeaways.</li>}
                                    </ul>
                                    <div className="ai-summary-box text-white" style={{ color: 'white' }}>
                                        <strong>AI Summary:</strong> {content?.summary}
                                    </div>
                                    
                                    <div className="mt-8 flex justify-end">
                                        <Button 
                                            onClick={handleContinue}
                                            className="bg-green-600 hover:bg-green-700 text-white"
                                        >
                                            <CheckCircle className="w-4 h-4 mr-2" />
                                            Complete & Continue
                                        </Button>
                                    </div>
                                </>
                            )}
                        </Card>
                    </div>

                    <div className="learning-sidebar">
                        <h2 className="section-title">Course Progress</h2>
                        <Card className="progress-card">
                            {modules.map((module, i) => {
                                const isCurrent = i === activeModuleIndex;
                                const isLocked = i > 0 && !modules[i-1].completed && !module.completed && i !== activeModuleIndex;
                                
                                return (
                                    <div
                                        key={i}
                                        onClick={() => !isLocked && handleModuleClick(i)}
                                        className={`module-item ${isCurrent ? 'active' : ''} ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        {module.completed ? (
                                            <CheckCircle className="check-icon" />
                                        ) : (
                                            <div className={`status-icon-wrapper ${isCurrent ? 'current' : 'pending'}`}>
                                                {isCurrent && <div className="status-dot" />}
                                            </div>
                                        )}
                                        <span className={`module-title ${isCurrent ? 'current' : ''}`}>
                                            {module.title} {isLocked && "(Locked)"}
                                        </span>
                                    </div>
                                );
                            })}
                        </Card>
                    </div>
                </div>
            </div>
            {/* Chatbot Placeholder until implemented */}
            <AiChatbot />

            {/* Final Assessment Quiz Modal */}
            <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Final Assessment: {course.title}</DialogTitle>
                        <DialogDescription>
                            {quizCompleted 
                                ? "Assessment Results" 
                                : `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`}
                        </DialogDescription>
                    </DialogHeader>

                    {!quizCompleted ? (
                        <div className="py-4">
                            <h3 className="mb-4 text-base font-medium leading-none">
                                {quizQuestions[currentQuestionIndex].question}
                            </h3>
                            <RadioGroup value={selectedAnswer} onValueChange={handleAnswerSelect} className="space-y-3">
                                {quizQuestions[currentQuestionIndex].options.map((option, idx) => (
                                    <div key={idx} className="flex items-center space-x-2">
                                        <RadioGroupItem value={option} id={`option-${idx}`} />
                                        <Label htmlFor={`option-${idx}`}>{option}</Label>
                                    </div>
                                ))}
                            </RadioGroup>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-6 text-center">
                            {quizPassed ? (
                                <div className="text-green-500 mb-2">
                                    <Trophy className="w-16 h-16 mx-auto" />
                                </div>
                            ) : (
                                <div className="text-red-500 mb-2">
                                    <AlertCircle className="w-16 h-16 mx-auto" />
                                </div>
                            )}
                            <h3 className="text-lg font-bold">
                                You scored {score} out of {quizQuestions.length}
                            </h3>
                            <p className="text-muted-foreground mt-2">
                                {quizPassed 
                                    ? "Excellent work! You have successfully completed this course." 
                                    : "You need at least 4 correct answers to pass. Don't give up!"}
                            </p>
                        </div>
                    )}

                    <DialogFooter>
                        {!quizCompleted ? (
                            <Button onClick={handleNextQuestion} disabled={!selectedAnswer}>
                                {currentQuestionIndex === quizQuestions.length - 1 ? "Submit Assessment" : "Next Question"}
                            </Button>
                        ) : (
                            <>
                                {!quizPassed && (
                                    <Button variant="outline" onClick={resetQuiz}>
                                        Try Again
                                    </Button>
                                )}
                                <Button onClick={() => setIsQuizOpen(false)}>
                                    {quizPassed ? "Close & Finish" : "Close"}
                                </Button>
                            </>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
