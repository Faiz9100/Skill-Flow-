import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Lock, Mail, Eye, EyeOff, LogIn, Users, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

export function LoginModal({ isOpen, onClose }) {
    const [isLogin, setIsLogin] = useState(true);
    const [isMentor, setIsMentor] = useState(false);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        if (isLogin) {
            try {
                const response = await fetch("http://localhost:8000/api/auth/login/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email, // Backend USERNAME_FIELD is email, so sending email is correct if serializer adapts, else might need 'username': email
                        password: password,
                    }),
                });

                const data = await response.json();

                if (response.ok) {
                    toast.success("Login successful!");
                    
                    // Store tokens
                    localStorage.setItem("accessToken", data.access);
                    localStorage.setItem("refreshToken", data.refresh);
                    
                    // We also store a basic user indicator for the demo dashboard to pick up immediately
                    // though it should ideally fetch from profile now
                    localStorage.setItem("user", email); 

                    // Navigate (pass user to state as fallback)
                    navigate("/dashboard", { state: { user: email } });
                    if(onClose) onClose();
                } else {
                    console.error("Login failed:", data);
                    toast.error(data.detail || "Invalid credentials. Please try again.");
                }
            } catch (error) {
                console.error("Login error:", error);
                toast.error("Network error. Please check your connection.");
            } finally {
                setIsLoading(false);
            }
        } else {
            // ... Signup logic (keep as mock or simple for now as requested focus is login verification)
            toast.success("Account created successfully! (Mock)");
            localStorage.setItem("user", username || email);
            navigate("/dashboard", { state: { user: username || email } });
            setIsLoading(false);
            if(onClose) onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="login-modal-overlay">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="login-modal-backdrop"
                        onClick={onClose}
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="login-modal-content"
                    >
                        <button className="login-modal-close" onClick={onClose}>
                            <X className="w-6 h-6" />
                        </button>

                        <Card className="login-card modal-variant">
                            <div className="login-header">
                                <div className="login-icon-container">
                                    <LogIn className="login-icon" />
                                </div>
                                <h1 className="login-title">
                                    {isLogin ? "Sign in with email" : "Create an account"}
                                </h1>
                                <p className="login-subtitle">
                                    {isLogin
                                        ? "Welcome back! Enter your details."
                                        : "Join SkillFlow AI today."}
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
                                                id="mentor-mode-modal"
                                                checked={isMentor}
                                                onChange={(e) => setIsMentor(e.target.checked)}
                                                className="mentor-checkbox"
                                            />
                                            <label htmlFor="mentor-mode-modal" className="mentor-label">
                                                Login as Mentor
                                            </label>
                                        </div>
                                        <a href="#" className="forgot-password-link">
                                            Forgot?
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

                             {/* Demo Credentials Hint */}
                            <div className="demo-credentials mt-4 text-center text-xs text-muted-foreground">
                                <p>Student: <b>demo 1</b> (Pwd: 12345678)</p>
                                <p>Mentor: <b>mentor</b> (Pwd: 12345678)</p>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
