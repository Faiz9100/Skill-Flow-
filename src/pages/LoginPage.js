import { useState, useEffect } from "react";

import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Zap, Lock, Mail, ArrowRight, Eye, EyeOff, LogIn, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { motion } from "motion/react";


export function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [isMentor, setIsMentor] = useState(false);
    const [username, setUsername] = useState(""); // Used as Name in signup
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    console.log("LoginPage: Mounted");

    // Auto-redirect removed to allow users to see login page if they manually navigate here
    // or if they are "logged in" but want to switch accounts.
    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        setTimeout(() => {
            if (isLogin) {
                // Login Logic
                const validUsers = ["demo 1", "demo 2", "demo 3"];

                if (isMentor) {
                    toast.success("Welcome back, Mentor!");
                    localStorage.setItem("user", "Mentor " + (username || "John"));
                    navigate("/mentor-dashboard");
                } else if (validUsers.includes(email.toLowerCase()) && password === "12345678") {
                    toast.success("Login successful!");
                    localStorage.setItem("user", email); // Using email as user identifier for simplicity
                    navigate("/dashboard", { state: { user: email } });
                } else if (email && password === "12345678") {
                    // Allow any email with correct password for generic testing if needed
                    toast.success("Login successful!");
                    localStorage.setItem("user", email);
                    navigate("/dashboard", { state: { user: email } });
                } else {
                    toast.error("Invalid credentials. Try 'demo 1' & '12345678'");
                }
            } else {
                // Sign Up Logic
                toast.success("Account created successfully!");
                localStorage.setItem("user", username || email); // Use name or email
                navigate("/dashboard", { state: { user: username || email } });
            }
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="login-page-container">

            {/* Background Decorative Elements */}
            <div className="login-bg-decoration">
                <div className="login-blob-purple" />
                <div className="login-blob-indigo" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="login-content-wrapper"
            >
                <Card className="login-card">

                    <div className="login-header">
                        <div className="login-icon-container">
                            <LogIn className="login-icon" />
                        </div>
                        <h1 className="login-title">
                            {isLogin ? "Sign in with email" : "Create an account"}
                        </h1>
                        <p className="login-subtitle">
                            {isLogin
                                ? "Welcome back! Enter your details to access your account."
                                : "Join SkillFlow AI to start your learning journey."}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="login-form">
                        {!isLogin && (
                            <div className="input-group">
                                <div className="input-wrapper">
                                    <Users className="input-icon" />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="login-input"
                                        placeholder="Full Name"
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        <div className="input-group">
                            <div className="input-wrapper">
                                <Mail className="input-icon" />
                                <input
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="login-input"
                                    placeholder={isLogin ? "Email or Username" : "Email Address"}
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <div className="input-wrapper">
                                <Lock className="input-icon" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="login-input password"
                                    placeholder="Password"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="password-toggle"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                        </div>

                        {isLogin && (
                            <div className="login-options">
                                <div className="mentor-checkbox-wrapper">
                                    <input
                                        type="checkbox"
                                        id="mentor-mode"
                                        checked={isMentor}
                                        onChange={(e) => setIsMentor(e.target.checked)}
                                        className="mentor-checkbox"
                                    />
                                    <label htmlFor="mentor-mode" className="mentor-label">
                                        Login as Mentor
                                    </label>
                                </div>
                                <a href="#" className="forgot-password-link">
                                    Forgot password?
                                </a>
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="login-button"
                            disabled={isLoading}
                        >
                            {isLoading ? "Processing..." : (isLogin ? "Sign In" : "Create Account")}
                        </Button>
                    </form>

                    <div className="signup-prompt">
                        <p className="signup-text">
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="signup-link"
                            >
                                {isLogin ? "Sign up" : "Sign in"}
                            </button>
                        </p>
                    </div>

                    <div className="divider-container">
                        <div className="divider-line" />
                        <span className="divider-text">Or sign in with</span>
                        <div className="divider-line" />
                    </div>

                    <div className="social-buttons-grid">
                        <button className="social-button">
                            <svg className="social-icon" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                        </button>
                        <button className="social-button">
                            <svg className="social-icon fb" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                        </button>
                        <button className="social-button">
                            <svg className="social-icon github" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78.39 0 1.14-.65 2.87-.72 2.14 0 3.89.89 4.8 2.5a5.53 5.53 0 0 1-2.95 4.86c-.7 1.55-.4 3.2 1.35 4.97-.28.58-.59 1.12-.9 1.63-1.03 1.82-2.12 3.58-4.25 3.58zm-3.02-13.84c.04-.15.98-4.5 4.9-4.25.1.2.22 2.75-2.22 4.91-1.7 1.48-3.9 1.05-4.08 1.05-.12-1.22.6-3.7 1.4-1.71z" />
                            </svg>
                        </button>
                    </div>

                </Card>

                {/* Demo Credentials Hint */}
                <div className="demo-credentials">
                    <p className="credential-text">Student: <span className="credential-highlight">demo 1</span> (Pwd: 12345678)</p>
                    <p className="credential-text">Mentor: <span className="credential-highlight">mentor</span> (Pwd: 12345678) <span className="credential-hint">*Check "Login as Mentor"*</span></p>
                </div>
            </motion.div>
        </div>
    );
}


