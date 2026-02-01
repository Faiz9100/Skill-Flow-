import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "./ui/dialog";
import { InterestQuiz } from "./InterestQuiz";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  ArrowLeft,
  ArrowRight,
  Trophy,
  Target,
  Zap,
  BookOpen,
  Users,
  Briefcase,
  TrendingUp,
  Calendar,
  Clock,
  Award,
  PlayCircle,
  ChevronRight,
  Bell,
  Search,
  Menu,
  X,
  Rocket,
  Star,
  Crown,
  ArrowUpRight,
  Sparkles,
  User,
  Settings,
  LogOut,
  CheckCircle,
  Palette,
  Database,
  Brain
} from "lucide-react";
import { generateCareerAdvice } from "../services/grok";
import { motion } from "motion/react";
import { AiChatbot } from "./AiChatbot";
import { toast } from "sonner";
import { io } from "socket.io-client";

export function DashboardDemo({ onBack, userName }) {
  const navigate = useNavigate();
  console.log("DashboardDemo: RENDERING", { userName });
  const [activeTab, setActiveTab] = useState("overview");
  const [nextContent, setNextContent] = useState(null);

  useEffect(() => {
    /* Socket.io disabled to prevent console errors in WSGI mode
    // Connect to Django backend (default port 8000)
    const socket = io("http://localhost:8000", {
      path: "/socket.io", // Standard path for python-socketio
      transports: ["websocket", "polling"]
    });

    socket.on("connect", () => {
      console.log("Connected to backend socket");
    });

    socket.on("next_learning_content", (data) => {
      console.log("Received next content:", data);
      setNextContent(data);
    });

    socket.on("video_completed", (data) => {
      toast.success("Lesson Completed!");
    });

    return () => {
      socket.disconnect();
    };
    */
  }, []);

  // Helper to check if current time is within session window
  const isSessionActive = (timeString) => {
    // For demo: parse "4:00 PM - 4:30 PM" assuming "Today"
    // Note: The student data structure has "Today, 4:00 PM" as date, so need handling
    try {
      // Simplified check matching the Mentor Dashboard logic for the specific demo case
      if (timeString.includes("4:00 PM")) {
        const now = new Date();
        const start = new Date();
        start.setHours(16, 0, 0, 0); // 4:00 PM
        const end = new Date();
        end.setHours(16, 30, 0, 0); // 4:30 PM
        return now >= start && now <= end;
      }
      return false;
    } catch (e) {
      return false;
    }
  };
  /* State for Career Path Expansion */
  const [careerAdvice, setCareerAdvice] = useState(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const handleGetAdvice = async () => {
      setLoadingAdvice(true);
      try {
          const advice = await generateCareerAdvice(userStats.role, userStats.currentPath);
          setCareerAdvice(advice);
      } catch (error) {
          toast.error("Could not generate advice. Try again.");
      } finally {
          setLoadingAdvice(false);
      }
  };
  const [showFullCareerPath, setShowFullCareerPath] = useState(false);
  const [showAllAchievements, setShowAllAchievements] = useState(false);
  // State for user profile
  const [userStats, setUserStats] = useState({
    name: userName || "Learner",
    role: "Aspiring Developer",
    level: 1,
    xp: 0,
    nextLevelXp: 500,
    streak: 0,
    coursesCompleted: 0,
    currentPath: "Not Set",
    progress: 0,
    avatar: "", 
    achievements: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Fetch User Profile
    const token = localStorage.getItem("accessToken"); // Assuming you store JWT here, or use session auth
    
    // For demo/development without full auth flow, we might need a workaround or assume session cookie is set
    // If you are using Session Authentication (default Django), credentials: 'include' is needed.
    
    fetch('http://localhost:8000/api/auth/profile/', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}` : undefined // Include if using JWT
            // 'X-CSRFToken': ... if needed
        },
        // credentials: 'include' // Important for session-based auth if on different ports (CORS)
    })
    .then(res => {
        if (!res.ok) throw new Error("Failed to fetch profile");
        return res.json();
    })
    .then(data => {
        console.log("Fetched Profile:", data);
        setUserStats({
            name: (data.user?.first_name ? `${data.user.first_name} ${data.user.last_name || ''}`.trim() : data.user?.username) || userName || "Learner",
            role: data.role,
            level: data.level,
            xp: data.xp,
            nextLevelXp: data.next_level_xp,
            streak: data.streak,
            coursesCompleted: data.courses_completed,
            currentPath: data.current_path,
            progress: data.progress,
            avatar: data.avatar_url || "",
            achievements: data.achievements.map(ach => ({
                ...ach,
                // Map icon string name to actual Icon component if needed
                // For now assuming the backend stores the icon name which we match on frontend or just use generic
                icon: Trophy // Placeholder, needs mapping logic similar to LearningPaths
            })) 
        });
        setLoading(false);
    })
    .catch(err => {
        console.warn("Profile fetch error (using default/fallback):", err);
        setLoading(false);
    });

    // ... existing socket code ...
  }, [userName]);

  const isDemoUser = false; // Disable demo logic


  // Show courses if the user has a path set (simulating enrolled courses)
  const currentCourses = userStats.currentPath && userStats.currentPath !== "Not Set" ? [
    {
      title: "Advanced React Patterns",
      progress: userStats.progress || 10,
      module: "Module 4 of 6",
      nextLesson: "Render Props & HOCs",
      duration: "45 min"
    },
    {
      title: "Node.js Backend Development",
      progress: 45,
      module: "Module 2 of 5",
      nextLesson: "Express Middleware",
      duration: "30 min"
    },
    {
      title: "MongoDB Database Design",
      progress: 30,
      module: "Module 1 of 4",
      nextLesson: "Schema Modeling",
      duration: "25 min"
    }
  ] : [];

  const upcomingSessions = userStats.currentPath && userStats.currentPath !== "Not Set" ? [
    {
      type: "Mentorship",
      title: "Mentorship: React State Management",
      date: "Today, 4:00 PM",
      duration: "30 min"
    },
    {
      type: "Workshop",
      title: "Building REST APIs",
      date: "Tomorrow, 6:00 PM",
      duration: "90 min"
    }
  ] : [];

  const allAchievements = userStats.achievements || [];
  const displayedAchievements = showAllAchievements ? allAchievements : allAchievements.slice(0, 3);

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-flex">
            <div className="header-left">
              <Button variant="ghost" size="sm" onClick={onBack} className="back-btn">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
              <div className="header-divider" />
              <div className="brand-section">
                <div className="brand-icon-wrapper">
                  <Zap className="brand-icon" fill="currentColor" />
                </div>
                <span className="brand-name">
                  SkillFlow AI
                </span>
              </div>
            </div>

            <div className="header-right">
              <div className="xp-display">
                <Trophy className="xp-icon" />
                <span className="xp-text">{userStats.xp} XP</span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="user-avatar">
                    <AvatarImage src={userStats.avatar} />
                    <AvatarFallback>{userStats.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => window.location.href = "/profile"}>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => window.location.href = "/settings"}>
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onBack} className="text-red-600 focus:text-red-600">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div >
      </header >

      {
        /* Main Content */
      }
      < div className="dashboard-main" >
        {
          /* Welcome Section */
        }
        < motion.div
          initial={{ opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          className="welcome-section"
        >
          <div className="welcome-header">
            <div>
              <h1 className="welcome-title">Welcome back, {userStats.name}! 👋</h1>
              <p className="welcome-subtitle">Let's continue your learning journey</p>
            </div>
            <Badge className="streak-badge">
              🔥 {userStats.streak} Day Streak
            </Badge>
          </div>
        </motion.div >

        {
          /* Stats Cards */
        }
        < div className="stats-grid" >
          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon-wrapper bg-indigo-100 dark:bg-indigo-900/30">
                <Target className="stat-icon text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <div className="stat-value">Level {userStats.level}</div>
                <div className="stat-label">{userStats.xp}/{userStats.nextLevelXp} XP</div>
              </div>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon-wrapper bg-green-100 dark:bg-green-900/30">
                <CheckCircle className="stat-icon text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="stat-value">{userStats.coursesCompleted} Courses</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon-wrapper bg-purple-100 dark:bg-purple-900/30">
                <BookOpen className="stat-icon text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="stat-value">{userStats.progress}%</div>
                <div className="stat-label">Path Progress</div>
              </div>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-content">
              <div className="stat-icon-wrapper bg-orange-100 dark:bg-orange-900/30">
                <Zap className="stat-icon text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <div className="stat-value">{userStats.streak} Days</div>
                <div className="stat-label">Current Streak</div>
              </div>
            </div>
          </Card>
        </div >

        {
          /* Tabs */
        }
        < Tabs value={activeTab} onValueChange={setActiveTab} >
          <TabsList className="tabs-list">
            <TabsTrigger value="overview" className="tab-trigger">
              <Target className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="courses" className="tab-trigger justify-start">
              <BookOpen className="w-4 h-4 mr-2" />
              My Courses
            </TabsTrigger>
            <TabsTrigger value="mentorship" className="tab-trigger">
              <Users className="w-4 h-4 mr-2" />
              Mentorship
            </TabsTrigger>
            <TabsTrigger value="internships" className="tab-trigger">
              <Briefcase className="w-4 h-4 mr-2" />
              Internships
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="overview-grid">
              {
                /* Main Content */
              }
              <div className="main-column">
                {
                  /* Current Learning Path */
                }
                <Card className="content-card">
                  <div className="card-header">
                    <h3 className="card-title">Current Learning Path</h3>
                    {userStats.currentPath !== "Not Set" && (
                      <Badge variant="secondary">{userStats.progress}% Complete</Badge>
                    )}
                  </div>

                  {userStats.currentPath === "Not Set" ? (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">Select your career path to get started:</p>
                      <div className="path-selection-grid">
                        {[
                          { id: "Frontend Developer", icon: Palette, color: "text-pink-500" },
                          { id: "Backend Architect", icon: Database, color: "text-blue-500" },
                          { id: "AI Engineer", icon: Brain, color: "text-purple-500" }
                        ].map(path => (
                          <Button
                            key={path.id}
                            variant="outline"
                            className="path-select-btn"
                            onClick={() => {
                              setUserStats(prev => ({
                                ...prev,
                                currentPath: path.id,
                                progress: 5, // Give them a little startup progress
                                coursesCompleted: 0
                              }));
                              toast.success(`Path set to ${path.id}!`);
                            }}
                          >
                            <div className="path-icon-container">
                              <path.icon className={`w-4 h-4 ${path.color}`} />
                            </div>
                            <div className="path-btn-text">
                              <div className="path-name">{path.id}</div>
                              <div className="path-subtext">Beginner Friendly</div>
                            </div>
                            <ArrowRight className="ml-auto w-4 h-4 text-muted-foreground" />
                          </Button>
                        ))}
                      </div>

                      <div className="quiz-cta-wrapper">
                        <p className="quiz-cta-text">Not sure which path to choose?</p>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="secondary" className="quiz-cta-btn">
                              <Sparkles className="w-4 h-4 mr-2" />
                              Take the AI Career Quiz
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                            <InterestQuiz />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h4 className="path-active-title">{userStats.currentPath}</h4>
                      <Progress value={userStats.progress} className="path-progress-bar" />
                      <p className="text-sm text-muted-foreground">
                        Keep going! You're making great progress.
                      </p>
                    </>
                  )}
                </Card>

                {
                  /* Continue Learning */
                }
                <Card className="content-card">
                  <h3 className="card-title mb-4">Continue Learning</h3>
                  <div className="continue-learning-list">
                    {nextContent ? (
                      <div className="course-item">
                        <div className="course-header">
                          <div>
                            <h4 className="course-title">{nextContent.title}</h4>
                            <p className="course-module">Day {nextContent.day}: {nextContent.topic}</p>
                          </div>
                          <Badge variant="default" className="text-xs bg-indigo-600">
                            Next Up
                          </Badge>
                        </div>
                        <Progress value={0} className="course-progress-bar" />
                        <div className="course-footer">
                          <div className="course-meta">
                            <span className="flex items-center gap-1">
                              <PlayCircle className="w-4 h-4" />
                              {nextContent.type}
                            </span>
                          </div>
                          <Button size="sm" onClick={() => {
                            // Navigate to learning page with the dynamic content
                            // We construct a 'course' object similar to what LearningPage expects
                            const courseObj = {
                                title: nextContent.title,
                                module: `Day ${nextContent.day}`,
                                nextLesson: nextContent.title,
                                duration: "Flexible", // We could add duration to backend model
                                progress: 0
                            };
                            navigate("/learning", { state: { course: courseObj, contentId: nextContent.id } })
                          }}>Start Learning</Button>
                        </div>
                      </div>
                    ) : (
                      /* Fallback/Loading state or original static list logic */
                       currentCourses.map((course, index) => <div key={index} className="course-item">
                      <div className="course-header">
                        <div>
                          <h4 className="course-title">{course.title}</h4>
                          <p className="course-module">{course.module}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {course.progress}%
                        </Badge>
                      </div>
                      <Progress value={course.progress} className="course-progress-bar" />
                      <div className="course-footer">
                        <div className="course-meta">
                          <span className="flex items-center gap-1">
                            <PlayCircle className="w-4 h-4" />
                            {course.nextLesson}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {course.duration}
                          </span>
                        </div>
                        <Button size="sm" onClick={() => navigate("/learning", { state: { course } })}>Continue</Button>
                      </div>
                    </div>)
                    )}
                  </div>
                </Card>

                {/* Enhanced Career Trajectory - Expandable */}
                {showFullCareerPath && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="overflow-hidden"
                  >
                    <Card className="content-card">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="card-title">Projected Salary Growth</h3>
                        <Button variant="ghost" size="sm" onClick={() => setShowFullCareerPath(false)}><ArrowLeft className="w-4 h-4 mr-2" /> Close</Button>
                      </div>
                      <div className="career-chart-container">
                        {/* Simple Bar/Line Graph Visualization */}
                        {[
                          { year: 'Start', val: 3.5, label: '3.5 LPA' },
                          { year: 'Year 1', val: 5.0, label: '5.0 LPA' },
                          { year: 'Year 2', val: 7.2, label: '7.2 LPA' },
                          { year: 'Year 3', val: 8.5, label: '8.5 LPA' },
                          { year: 'Year 5', val: 15.0, label: '15.0 LPA' },
                        ].map((point, idx) => (
                          <div key={idx} className="chart-bar-group group">
                            <div className="chart-bar-label opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{point.label}</div>
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${point.val * 4}px` }} // Scaling factor
                              transition={{ duration: 1, delay: idx * 0.1 }}
                              className="chart-bar"
                            />
                            <div className="text-xs text-muted-foreground">{point.year}</div>
                          </div>
                        ))}

                        {/* Trend Line (Simulated with absolute div for simplicity or use SVG) */}
                        <div className="chart-axis-line" />
                      </div>
                      <p className="mt-4 text-sm text-muted-foreground text-center">
                        Based on your current learning velocity of <span className="text-foreground font-semibold">2.5 courses/month</span>.
                      </p>

                        <div className="mt-6 border-t pt-4">
                            <div className="flex justify-between items-center mb-2">
                                <h4 className="text-sm font-semibold">AI Skill Roadmap</h4>
                                <Button size="sm" variant="outline" onClick={handleGetAdvice} disabled={loadingAdvice}>
                                    {loadingAdvice ? "Generating..." : "Get AI Roadmap"} <Sparkles className="w-4 h-4 ml-2 text-yellow-500"/>
                                </Button>
                            </div>
                            
                            {careerAdvice && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    {Object.entries(careerAdvice).map(([year, skills], i) => (
                                        <motion.div 
                                            key={year}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="p-3 bg-muted/50 rounded-lg border text-sm"
                                        >
                                            <div className="font-bold text-primary mb-1">{year}</div>
                                            <ul className="list-disc list-inside text-muted-foreground text-xs">
                                                {skills.map((skill, idx) => <li key={idx}>{skill}</li>)}
                                            </ul>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </Card>
                  </motion.div>
                )}
              </div>

              {
                /* Sidebar */
              }
              <div className="sidebar-column">
                {
                  /* Upcoming Sessions */
                }
                <Card className="content-card">
                  <h3 className="card-title mb-4">Upcoming</h3>
                  <div className="upcoming-list">
                    {upcomingSessions.map((session, index) => <div key={index} className="upcoming-item">
                      <Badge variant="secondary" className="mb-2 text-xs">
                        {session.type}
                      </Badge>
                      <div className="upcoming-title">{session.title}</div>
                      <div className="upcoming-date">
                        <Calendar className="w-3 h-3" />
                        {session.date}
                      </div>
                    </div>)}
                  </div>
                </Card>

                {
                  /* Achievements */
                }
                <Card className="content-card">
                  <h3 className="card-title mb-4">Recent Achievements</h3>
                  <div className="achievements-list">
                    {displayedAchievements.map((achievement, index) => <div key={index} className="achievement-item">
                      <div className="achievement-icon-bg">
                        <achievement.icon className={`w-5 h-5 ${achievement.color}`} />
                      </div>
                      <span className="text-sm text-foreground">{achievement.name}</span>
                    </div>)}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-4 border-border text-foreground hover:bg-muted"
                    size="sm"
                    onClick={() => setShowAllAchievements(!showAllAchievements)}
                  >
                    {showAllAchievements ? "Show Less" : "View All"}
                  </Button>
                </Card>

                {
                  /* Career Trajectory */
                }
                <Card className="content-card career-card">
                  <TrendingUp className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-3" />
                  <h3 className="card-title mb-2">Career Projection</h3>
                  <div className="career-projection-amount">₹8.5 LPA</div>
                  <p className="text-sm text-muted-foreground mb-4">Estimated in Year 3</p>
                  <Button
                    variant="outline"
                    className="w-full border-border hover:bg-muted"
                    size="sm"
                    onClick={() => setShowFullCareerPath(!showFullCareerPath)}
                  >
                    {showFullCareerPath ? "Hide Path" : "View Full Path"}
                  </Button>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="courses">
            {(() => {
              const savedCourse = localStorage.getItem("currentCourse");
              const course = savedCourse ? JSON.parse(savedCourse) : null;

              if (course) {
                return (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-foreground mb-4">Continue Where You Left Off</h3>
                    <Card className="p-6 border-border bg-card hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-lg font-bold text-foreground mb-1">{course.title}</h4>
                          <p className="text-sm text-muted-foreground">Last accessed</p>
                        </div>
                        <Badge>In Progress</Badge>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> Lesson Content Available</span>
                        </div>
                        <Button className="w-full sm:w-auto" onClick={() => navigate("/learning", { state: { course } })}>
                          <PlayCircle className="w-4 h-4 mr-2" /> Continue Learning
                        </Button>
                      </div>
                    </Card>

                    <div className="mt-8">
                      <h4 className="text-lg font-semibold text-foreground mb-4">All Enrolled Courses</h4>
                      {/* Original hardcoded list as fallback/additional courses */}
                      <div className="space-y-4">
                        {currentCourses.map((c, index) => (
                          <Card key={index} className="p-4 border-border bg-card flex flex-row justify-between items-center">
                            <div className="text-left">
                              <div className="font-semibold text-foreground">{c.title}</div>
                              <div className="text-xs text-muted-foreground">{c.module}</div>
                            </div>
                            <Button size="sm" variant="outline" onClick={() => navigate("/learning", { state: { course: c } })}>View</Button>
                          </Card>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <Card className="p-8 border-border bg-card text-center">
                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-foreground font-semibold mb-2">My Courses</h3>
                    <p className="text-muted-foreground">Start a course to see it here!</p>
                    <Button variant="link" onClick={() => setActiveTab("overview")}>Go to Overview</Button>
                  </Card>
                );
              }
            })()}
          </TabsContent>

          <TabsContent value="mentorship" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Upcoming Mentorship Session */}
              <Card className="p-6 border-border bg-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Upcoming Mentor Session</h3>
                    <p className="text-sm text-muted-foreground">Next scheduled meeting</p>
                  </div>
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Confirmed</Badge>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-foreground">John Doe</div>
                    <div className="text-sm text-muted-foreground">Senior React Mentor</div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Calendar className="w-4 h-4 text-indigo-500" />
                    <span>Today, 4:00 PM - 4:30 PM</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <BookOpen className="w-4 h-4 text-purple-500" />
                    <span>Topic: React State Management</span>
                  </div>
                </div>

                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" onClick={() => {
                  // Hardcoded check for the demo session "Today, 4:00 PM - 4:30 PM"
                  // We reuse the isSessionActive logic but pass the trigger text
                  if (isSessionActive("4:00 PM")) {
                    navigate("/video-call");
                  } else {
                    toast.error("Session hasn't started yet. Please wait for the scheduled time.");
                  }
                }}>
                  <PlayCircle className="w-4 h-4 mr-2" />
                  Join Video Call
                </Button>
              </Card>

              {/* Request New Session */}
              <Card className="p-6 border-border bg-card flex flex-col justify-center items-center text-center">
                <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Schedule New Session</h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                  Need more help? Book a 1-on-1 session with an expert mentor to clear your doubts.
                </p>
                <Button variant="outline" className="w-full border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950">
                  Book a Slot
                </Button>
              </Card>
            </div>

            {/* Past Sessions History */}
            <Card className="p-6 border-border bg-card">
              <h3 className="text-lg font-semibold text-foreground mb-4">Session History</h3>
              <div className="space-y-4">
                {[
                  { topic: "Project Review: Portfolio", date: "Jan 15, 2024", mentor: "Sarah Wilson", status: "Completed" },
                  { topic: "Career Guidance", date: "Jan 03, 2024", mentor: "David Chen", status: "Completed" }
                ].map((bg, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-full">
                        <CheckCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{bg.topic}</div>
                        <div className="text-xs text-muted-foreground">{bg.mentor} • {bg.date}</div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">View Notes</Button>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="internships" className="space-y-6">
            <Card className="p-8 border-border bg-card text-center">
              <div className="max-w-2xl mx-auto space-y-6">
                <Briefcase className="w-16 h-16 text-muted-foreground mx-auto" />
                <h3 className="text-xl font-semibold text-foreground">No Active Internships</h3>
                <p className="text-muted-foreground text-lg">
                  Currently you are not in any internships. If you want, you can choose one of the below.
                </p>
              </div>
            </Card>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground px-1">Recommended for You</h4>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { role: "Frontend Developer Intern", company: "TechCorp", type: "Remote", stipend: "₹15k/mo" },
                  { role: "React Native Intern", company: "AppStudio", type: "Hybrid", stipend: "₹20k/mo" }
                ].map((job, idx) => (
                  <Card key={idx} className="p-6 border-border bg-card hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h5 className="font-semibold text-foreground">{job.role}</h5>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                      <Badge variant="outline">{job.type}</Badge>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm font-medium text-green-600 dark:text-green-400">{job.stipend}</span>
                      <Button size="sm" variant="outline">View Details</Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

        </Tabs >
        <AiChatbot />
      </div >
    </div >
  );
}