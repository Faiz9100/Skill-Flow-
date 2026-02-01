import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Code, Palette, LineChart, Cpu, ArrowRight, Clock, Award, Compass } from "lucide-react";
import { InterestQuiz } from "./InterestQuiz";

export function LearningPathsSection() {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState(0);
  const [learningPaths, setLearningPaths] = useState([]);
  
  const iconMap = {
    "Code": Code,
    "Cpu": Cpu,
    "Palette": Palette,
    "LineChart": LineChart,
    "Compass": Compass
  };

  useEffect(() => {
    fetch('http://localhost:8000/api/courses/career-paths/')
      .then(res => res.json())
      .then(data => {
        const processedData = data.map(path => ({
            ...path,
            id: path.id, 
            icon: iconMap[path.icon] || Code, 
            students: path.students_count 
        }));
        setLearningPaths(processedData);
      })
      .catch(err => console.error("Failed to fetch learning paths:", err));
  }, []);

  const currentPath = learningPaths[selectedPath] || (learningPaths.length > 0 ? learningPaths[0] : null);

  if (learningPaths.length === 0) {
      return <div className="text-white text-center p-10">Loading Learning Paths...</div>; 
  }
  return <section id="learning" className="learning-section">
    <div className="learning-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6 }}
        className="learning-header"
      >
        <Badge className="learning-badge">
          Neural Learning Paths
        </Badge>
        <h2 className="learning-title">
          Choose Your Career Path
        </h2>
        <p className="learning-description">
          AI-powered learning paths that adapt to your pace, style, and goals. Start learning today.
        </p>
      </motion.div>

      <div className="learning-grid row">
        {
          /* Path Selection */
        }
        <div className="path-list col-3">
          {learningPaths.map((path, index) => <motion.div
            key={path.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card
              className={`path-card ${selectedPath === index ? "active" : ""} ${path.id === 4 ? "text-white" : ""}`}
              onClick={() => setSelectedPath(index)}
            >
              <div className="path-card-content">
                <div className={`path-icon-wrapper ${path.gradient}`}>
                  <path.icon className="path-icon" />
                </div>
                <div className="path-info">
                  <div className="path-header">
                    <h3 className="path-name">{path.title}</h3>
                    <Badge
                      className={`path-difficulty ${path.difficulty === "Beginner" ? "difficulty-beginner" :
                        path.difficulty === "Intermediate" ? "difficulty-intermediate" :
                        path.difficulty === "Easy" ? "difficulty-easy" :
                          "difficulty-advanced"
                        }`}
                      variant="outline"
                    >
                      {path.difficulty}
                    </Badge>
                  </div>
                  <p className="path-desc">{path.description}</p>
                  <div className="path-meta">
                    <span className="path-meta-item">
                      <Clock className="path-meta-icon" />
                      {path.duration}
                    </span>
                    <span>{path.students.toLocaleString()} students</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>)}
        </div>

        {
          /* Path Details */
        }
        <motion.div
           key={selectedPath}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.4 }}
           className="details-wrapper col-9"
         >
          {currentPath.isQuiz ? (
            <div className="quiz-container">
               <InterestQuiz />
            </div>
          ) : (
           <Card className="details-card">
             <div className={`details-icon-wrapper ${currentPath.gradient}`}>
               <currentPath.icon className="details-icon" />
             </div>
 
             <h3 className="details-title">{currentPath.title}</h3>
             <p className="details-desc">{currentPath.description}</p>
 
             {
               /* Stats */
             }
             <div className="stats-grid">
               <div className="stat-box">
                 <div className="stat-label">Duration</div>
                 <div className="stat-value">{currentPath.duration}</div>
               </div>
               <div className="stat-box">
                 <div className="stat-label">Avg. Salary</div>
                 <div className="stat-value">{currentPath.salary}</div>
               </div>
             </div>
 
             {
               /* Skills */
             }
             <div className="skills-section">
               <div className="skills-header">
                 <Award className="skills-icon" />
                 <span className="skills-label">Skills You'll Master</span>
               </div>
               <div className="skills-list">
                 {currentPath.skills.map((skill, index) => <Badge key={index} variant="secondary">
                   {skill}
                 </Badge>)}
               </div>
             </div>
 
             {
               /* Progress Example */
             }
             <div className="progress-section">
               <div className="progress-header">
                 <span className="progress-label">Learning Progress</span>
                 <span className="progress-label">0%</span>
               </div>
               <Progress value={0} className="h-2" />
             </div>
 
             <Button
               onClick={() => {
                 const user = localStorage.getItem("user");
                 if (user) {
                   navigate("/dashboard");
                 } else {
                   navigate("/login");
                 }
               }}
               className="start-btn"
             >
               Start Learning
               <ArrowRight className="w-4 h-4 ml-2" />
             </Button>
           </Card>
          )} 
        </motion.div>
      </div>
    </div>
  </section>;
}
